import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const root = path.resolve(import.meta.dirname, "..");

function loadConfig(environment) {
  const source = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  });
  const exported = {};
  vm.runInNewContext(outputText, {
    exports: exported,
    process: { env: { NODE_ENV: environment } },
  });
  return exported.default;
}

test("production responses receive consistent security headers on every path", async () => {
  const config = loadConfig("production");
  assert.equal(config.poweredByHeader, false);
  const rules = await config.headers();
  assert.equal(rules.length, 1);
  assert.equal(rules[0].source, "/:path*");
  const headers = Object.fromEntries(rules[0].headers.map(({ key, value }) => [key, value]));
  assert.equal(headers["X-Frame-Options"], "DENY");
  assert.equal(headers["X-Content-Type-Options"], "nosniff");
  assert.equal(headers["Referrer-Policy"], "strict-origin-when-cross-origin");
  assert.match(headers["Permissions-Policy"], /camera=\(\), microphone=\(\), geolocation=\(\)/);
  assert.equal(headers["Strict-Transport-Security"], "max-age=31536000");
  const csp = headers["Content-Security-Policy"];
  assert.match(csp, /script-src 'self' 'unsafe-inline';/);
  assert.match(csp, /style-src 'self' 'unsafe-inline';/);
  assert.match(csp, /img-src 'self' data: blob:;/);
  assert.match(csp, /object-src 'none';/);
  assert.match(csp, /frame-ancestors 'none';/);
  assert.match(csp, /upgrade-insecure-requests;/);
  assert.doesNotMatch(csp, /unsafe-eval|ws:|\r|\n/);
});

test("development allows debugging without forcing local HTTP onto HTTPS", async () => {
  const rules = await loadConfig("development").headers();
  const headers = Object.fromEntries(rules[0].headers.map(({ key, value }) => [key, value]));
  assert.match(headers["Content-Security-Policy"], /'unsafe-eval'/);
  assert.match(headers["Content-Security-Policy"], /connect-src 'self' ws:;/);
  assert.doesNotMatch(headers["Content-Security-Policy"], /upgrade-insecure-requests/);
  assert.equal(headers["Strict-Transport-Security"], undefined);
});

test("commit generation passes messages as arguments without invoking a shell", () => {
  const calls = [];
  const writes = [];
  const source = fs.readFileSync(path.join(root, "src/generate_commits.js"), "utf8");
  const maliciousMessage = 'quoted " message $(touch SHOULD_NOT_EXIST) `whoami` & echo test';
  const fixture = source.replace(
    '"Initial commit - project setup and dependencies config"',
    JSON.stringify(maliciousMessage),
  );
  assert.notEqual(fixture, source);
  vm.runInNewContext(fixture, {
    __dirname: path.join(root, "src"),
    process: { env: {} },
    console: { log() {} },
    require(name) {
      if (name === "fs") return { appendFileSync: (...args) => writes.push(args) };
      if (name === "path") return path;
      if (name === "child_process") return {
        execFileSync(command, args, options) {
          assert.equal(command, "git");
          assert.equal(options.shell, undefined);
          calls.push({ command, args: Array.from(args) });
        },
      };
      throw new Error(`Unexpected import: ${name}`);
    },
  });
  assert.ok(writes.length > 0);
  assert.equal(calls.length, writes.length * 2);
  assert.deepEqual(calls[0].args, ["add", "changelog.md"]);
  assert.deepEqual(calls[1].args, ["commit", "-m", `${maliciousMessage} (#1)`]);
  for (let i = 0; i < calls.length; i += 2) {
    assert.deepEqual(calls[i].args, ["add", "changelog.md"]);
    assert.equal(calls[i + 1].args[0], "commit");
    assert.equal(calls[i + 1].args[1], "-m");
    assert.equal(calls[i + 1].args.length, 3);
  }
});
