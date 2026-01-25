#!/usr/bin/env node
/**
 * Extract text from PDF(s) automatically.
 * Usage:
 *   node scripts/extract_pdf.js                    # extract ~/Downloads/p4012.pdf, p4491.pdf
 *   node scripts/extract_pdf.js path/to/file.pdf   # extract specific file
 *   node scripts/extract_pdf.js p4012 p4491        # extract by basename from Downloads
 *
 * Output: src/data/<basename>_extracted.txt
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

let pdfParse;
try {
  pdfParse = require('pdf-parse');
} catch (e) {
  console.error('pdf-parse not installed. Run: npm install');
  process.exit(1);
}

const DOWNLOADS = path.join(os.homedir(), 'Downloads');
const DEFAULT_PDFS = ['p4012.pdf', 'p4491.pdf'];
const OUT_DIR = path.join(__dirname, '..', 'src', 'data');

function resolvePdfPath(arg) {
  if (path.isAbsolute(arg)) return arg;
  const withExt = arg.endsWith('.pdf') ? arg : `${arg}.pdf`;
  const fromCwd = path.join(process.cwd(), withExt);
  if (fs.existsSync(fromCwd)) return fromCwd;
  return path.join(DOWNLOADS, path.basename(withExt));
}

function ensureOutDir() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function extractOne(pdfPath) {
  const buf = fs.readFileSync(pdfPath);
  const data = await pdfParse(buf);
  return { text: data.text, numPages: data.numpages };
}

function basenameNoExt(filePath) {
  return path.basename(filePath, path.extname(filePath));
}

async function main() {
  ensureOutDir();

  const args = process.argv.slice(2);
  let pdfPaths = [];

  if (args.length === 0) {
    pdfPaths = DEFAULT_PDFS.map((name) => path.join(DOWNLOADS, name)).filter((p) =>
      fs.existsSync(p)
    );
    if (pdfPaths.length === 0) {
      console.log('No default PDFs found in Downloads. Usage:');
      console.log('  node scripts/extract_pdf.js [path/to/file.pdf | p4012 | p4491 ...]');
      console.log('  Defaults: ' + DEFAULT_PDFS.map((n) => path.join(DOWNLOADS, n)).join(', '));
      process.exit(1);
    }
  } else {
    for (const a of args) {
      const p = resolvePdfPath(a);
      if (!fs.existsSync(p)) {
        console.warn('Skip (not found):', p);
        continue;
      }
      pdfPaths.push(p);
    }
    if (pdfPaths.length === 0) {
      console.error('No valid PDF paths.');
      process.exit(1);
    }
  }

  console.log('Extracting', pdfPaths.length, 'PDF(s)...\n');

  for (const pdfPath of pdfPaths) {
    const name = basenameNoExt(pdfPath);
    const outPath = path.join(OUT_DIR, `${name}_extracted.txt`);

    try {
      const { text, numPages } = await extractOne(pdfPath);
      fs.writeFileSync(outPath, text, 'utf8');
      console.log(`✓ ${path.basename(pdfPath)} → ${path.relative(process.cwd(), outPath)}`);
      console.log(`  Pages: ${numPages} | Chars: ${text.length}`);
      console.log(`  Preview: ${text.slice(0, 120).replace(/\n/g, ' ')}...`);
      console.log('');
    } catch (err) {
      console.error(`✗ ${pdfPath}:`, err.message);
    }
  }

  console.log('Done.');
}

main();
