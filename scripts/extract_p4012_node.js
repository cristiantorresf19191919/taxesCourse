const fs = require('fs');
const path = require('path');

// Try to use pdf-parse if available, otherwise provide instructions
let pdfParse;
try {
  pdfParse = require('pdf-parse');
} catch (e) {
  console.log('pdf-parse not installed. Attempting to install...');
  console.log('Please run: npm install pdf-parse');
  process.exit(1);
}

async function extractPDF() {
  const pdfPath = path.join(require('os').homedir(), 'Downloads', 'p4012.pdf');
  
  if (!fs.existsSync(pdfPath)) {
    console.error(`PDF not found at: ${pdfPath}`);
    process.exit(1);
  }

  console.log(`Extracting text from: ${pdfPath}`);
  console.log(`File size: ${(fs.statSync(pdfPath).size / 1024 / 1024).toFixed(2)} MB`);

  try {
    const dataBuffer = fs.readFileSync(pdfPath);
    const data = await pdfParse(dataBuffer);
    
    const outputPath = path.join(__dirname, '..', 'src', 'data', 'p4012_extracted.txt');
    const outputDir = path.dirname(outputPath);
    
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(outputPath, data.text, 'utf-8');
    
    console.log(`\n✓ Extracted ${data.text.length} characters`);
    console.log(`✓ Saved to: ${outputPath}`);
    console.log(`\nFirst 1000 characters:`);
    console.log(data.text.substring(0, 1000));
    console.log('\n...\n');
    console.log(`Last 500 characters:`);
    console.log(data.text.substring(data.text.length - 500));
    
    return data.text;
  } catch (error) {
    console.error('Error extracting PDF:', error);
    process.exit(1);
  }
}

extractPDF();
