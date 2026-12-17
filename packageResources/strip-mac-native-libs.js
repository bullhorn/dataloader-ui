// Apple notarization rejects unsigned Mach-O binaries inside bundled jars.
// The dataloader jar ships JNA's darwin libjnidispatch.jnilib (unsigned, no arm64),
// so remove it from the staged jar before electron-builder signs and notarizes.
const { execFileSync } = require('child_process');
const { readdirSync } = require('fs');
const path = require('path');

if (process.platform !== 'darwin') {
  process.exit(0);
}

const dir = path.join('dist', 'dataloader');
const jars = readdirSync(dir).filter((name) => /^dataloader-.*\.jar$/.test(name));
if (jars.length === 0) {
  console.error(`ERROR: no dataloader jar found in ${dir}`);
  process.exit(1);
}

for (const jar of jars) {
  const jarPath = path.join(dir, jar);
  const listing = execFileSync('unzip', ['-Z1', jarPath], { maxBuffer: 64 * 1024 * 1024 }).toString();
  if (!listing.split('\n').some((entry) => entry.startsWith('com/sun/jna/darwin/'))) {
    console.log(`${jar}: no darwin JNA libs to strip`);
    continue;
  }
  execFileSync('zip', ['-q', '-d', jarPath, 'com/sun/jna/darwin/*'], { stdio: 'inherit' });
  console.log(`${jar}: stripped com/sun/jna/darwin/*`);
}
