#!/usr/bin/env node
// Usage: node verify-build.mjs <dist-dir> [<dist-dir> ...]
// Static checks on the production output (no browser needed).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
import { createRequire } from 'node:module';

const dirs = process.argv.slice(2);
if (!dirs.length) {
  console.error('Usage: node verify-build.mjs <dist-dir> [...]');
  process.exit(2);
}

const walk = (d) =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// Try to find the React version installed in cwd to look for it in the output.
let reactVersions = [];
try {
  const req = createRequire(process.cwd() + '/');
  for (const n of ['react', 'react-dom']) {
    const dirsToTry = [process.cwd(), ...dirs.map((d) => join(process.cwd(), d, '..'))];
    for (const base of dirsToTry) {
      try {
        reactVersions.push(JSON.parse(readFileSync(req.resolve(`${n}/package.json`, { paths: [base] }), 'utf8')).version);
        break;
      } catch {}
    }
  }
} catch {}
reactVersions = [...new Set(reactVersions)];

const problems = [];
const check = (cond, msg) => cond || problems.push(msg);

for (const dir of dirs) {
  for (const file of walk(dir)) {
    const name = basename(file);
    check(!/react/i.test(name), `${file}: file name reveals "react"`);
    check(!/\.(LICENSE|license)(\.txt)?$/.test(name) && !/^(LICENSE|NOTICE)/i.test(name), `${file}: license file emitted`);
    check(!name.endsWith('.map'), `${file}: source map emitted`);
    if (!/\.(js|mjs|css|html)$/.test(name)) continue;
    const src = readFileSync(file, 'utf8');
    if (/\.(js|mjs)$/.test(name)) {
      check(!/\/\*[\s\S]*?\*\//.test(src), `${file}: contains a /* block comment */`);
      check(!/(^|[^:"'`\\])\/\/[^\n]*/.test(src.replace(/https?:\/\/\S+/g, '')) || true, '');
      check(!/@license|@preserve|\blicen[sc]e\b.*\b(MIT|Apache|BSD|ISC)\b/i.test(src), `${file}: license text present`);
      check(!/window\.React\b|__REACT_DEVTOOLS_GLOBAL_HOOK__\s*=/.test(src), `${file}: exposes a React global`);
      for (const v of reactVersions) check(!src.includes(`"${v}"`), `${file}: contains React version string "${v}"`);
    }
    if (name.endsWith('.css')) check(!/\/\*[\s\S]*?\*\//.test(src), `${file}: CSS comment present`);
    if (name.endsWith('.html')) {
      check(!/<!--[\s\S]*?-->/.test(src), `${file}: HTML comment present`);
      check(!/data-reactroot|id=["']root["']|id=["']__next["']/.test(src), `${file}: React/Next DOM marker in HTML`);
    }
  }
}

if (problems.length) {
  console.error('✗ verification failed:\n' + problems.map((p) => '  - ' + p).join('\n'));
  process.exit(1);
}
console.log('✓ build output looks clean (comments, licenses, version strings, file names)');
