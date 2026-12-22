// Runs at the end of `stage`, on every platform.
//
// 1. Verifies the Data Loader CLI jar actually made it into dist/dataloader.
//    The app loads it from resources/app.asar.unpacked/dataloader at runtime, and if it is
//    absent the installer still builds and ships, but every login or load fails with
//    "Data Loader CLI is Missing!". That shipped in 2.13.5 and 2.13.6 (see BH-103036),
//    because `copyfiles` was given a single-quoted glob which cmd.exe does not strip, so the
//    copy silently matched nothing on Windows while working fine on macOS.
//    Failing loudly here is the point: a missing CLI must break the build, not the customer.
//
// 2. On macOS only, removes JNA's darwin libjnidispatch.jnilib from the jar. It is an
//    unsigned Mach-O binary and Apple's notary service rejects the whole app because of it.
//    It arrives via tika-parsers 1.14 -> netcdf4, has no arm64 slice, and nothing on macOS
//    uses it.

const { execFileSync } = require('child_process');
const { existsSync, readdirSync } = require('fs');
const path = require('path');

const dir = path.join('dist', 'dataloader');

if (!existsSync(dir)) {
  console.error(`ERROR: ${dir} does not exist — the Data Loader CLI was not staged.`);
  console.error('The installer would build without it and fail at runtime with "Data Loader CLI is Missing!".');
  console.error('Check that the `download` script ran and that `copyfiles` matched dataloader/**/*.');
  process.exit(1);
}

const jars = readdirSync(dir).filter((name) => /^dataloader-.*\.jar$/.test(name));
if (jars.length === 0) {
  console.error(`ERROR: no dataloader-*.jar found in ${dir} — the Data Loader CLI was not staged.`);
  console.error('The installer would build without it and fail at runtime with "Data Loader CLI is Missing!".');
  process.exit(1);
}

console.log(`CLI staged: ${jars.join(', ')}`);

if (process.platform !== 'darwin') {
  process.exit(0);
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
