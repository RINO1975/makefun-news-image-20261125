import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The submission is a finished image. Rendering tools are build-time only.
const repository = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(repository, 'entry.png'));
const magic = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
// Canonical render after fixing numbers-strip label clearance.
const expected = 'ead0bf3886ee5f319a682bdec88a641b9bce4f008d47df8ad3f8ba1633cdd348';

if (source.length < 33 || source.length > 1_048_576) {
  throw new Error(`Invalid PNG size: ${source.length} bytes`);
}
if (!source.subarray(0, 8).equals(magic)) {
  throw new Error('entry.png does not have the PNG signature');
}
if (source.readUInt32BE(8) !== 13 || source.toString('ascii', 12, 16) !== 'IHDR' ||
    source.readUInt32BE(16) !== 1024 || source.readUInt32BE(20) !== 1024) {
  throw new Error('entry.png must be exactly 1024 by 1024 pixels');
}
const digest = createHash('sha256').update(source).digest('hex');
if (digest !== expected) {
  throw new Error(`entry.png checksum mismatch: ${digest}`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(destination, { recursive: true });
const outputPath = join(destination, 'entry.png');
writeFileSync(outputPath, source);
if (!readFileSync(outputPath).equals(source)) {
  throw new Error('Output verification failed: written bytes differ from entry.png');
}
console.log(`Wrote entry.png: ${source.length} bytes; sha256 ${digest}`);
