/**
 * Automatic PDF Extraction Script for Publication 4012
 * 
 * This script extracts text from the PDF and structures it for the web app.
 * 
 * Prerequisites:
 * 1. Install pdf-parse: npm install pdf-parse
 * 2. Ensure the PDF is at: C:\Users\crist\Downloads\p4012.pdf
 * 
 * Run: node scripts/extract_p4012_auto.js
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

// Try to load pdf-parse
let pdfParse;
try {
  pdfParse = require('pdf-parse');
  console.log('✓ pdf-parse loaded successfully');
} catch (e) {
  console.error('✗ pdf-parse not found. Please install it first:');
  console.error('  npm install pdf-parse');
  process.exit(1);
}

const PDF_PATH = path.join(os.homedir(), 'Downloads', 'p4012.pdf');
const OUTPUT_DIR = path.join(__dirname, '..', 'src', 'data');
const OUTPUT_TXT = path.join(OUTPUT_DIR, 'p4012_extracted.txt');
const OUTPUT_JSON = path.join(OUTPUT_DIR, 'p4012_structured.json');

// Helper function to detect sections in text
function detectSections(text) {
  const lines = text.split('\n');
  const sections = [];
  let currentSection = null;
  let currentContent = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // Detect section headers (all caps, numbered, or specific patterns)
    if (line.length > 0 && (
      /^[A-Z][A-Z\s]{10,}$/.test(line) || // All caps headers
      /^\d+\.\s+[A-Z]/.test(line) || // Numbered sections
      /^[A-Z][a-z]+(\s+[A-Z][a-z]+)*:?$/.test(line) && line.length < 80 // Title case headers
    )) {
      // Save previous section
      if (currentSection) {
        sections.push({
          heading: currentSection,
          content: currentContent.join('\n').trim(),
        });
      }
      // Start new section
      currentSection = line;
      currentContent = [];
    } else if (line.length > 0) {
      currentContent.push(line);
    }
  }

  // Add last section
  if (currentSection) {
    sections.push({
      heading: currentSection,
      content: currentContent.join('\n').trim(),
    });
  }

  return sections;
}

// Helper function to clean and structure text
function cleanText(text) {
  // Remove excessive whitespace
  text = text.replace(/\n{3,}/g, '\n\n');
  // Remove page numbers if they exist
  text = text.replace(/^\s*\d+\s*$/gm, '');
  return text.trim();
}

async function extractPDF() {
  console.log('Starting PDF extraction...');
  console.log(`PDF Path: ${PDF_PATH}`);

  if (!fs.existsSync(PDF_PATH)) {
    console.error(`✗ PDF not found at: ${PDF_PATH}`);
    console.error('Please ensure the PDF is in your Downloads folder.');
    process.exit(1);
  }

  const stats = fs.statSync(PDF_PATH);
  console.log(`✓ PDF found (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);

  try {
    console.log('\nReading PDF file...');
    const dataBuffer = fs.readFileSync(PDF_PATH);
    
    console.log('Extracting text (this may take a while for large PDFs)...');
    const data = await pdfParse(dataBuffer);
    
    console.log(`✓ Extracted ${data.text.length} characters`);
    console.log(`✓ PDF has ${data.numpages} pages`);

    // Ensure output directory exists
    if (!fs.existsSync(OUTPUT_DIR)) {
      fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    // Save raw extracted text
    console.log('\nSaving raw extracted text...');
    fs.writeFileSync(OUTPUT_TXT, data.text, 'utf-8');
    console.log(`✓ Saved to: ${OUTPUT_TXT}`);

    // Clean and structure the text
    console.log('\nStructuring content...');
    const cleanedText = cleanText(data.text);
    const sections = detectSections(cleanedText);

    console.log(`✓ Detected ${sections.length} sections`);

    // Save structured JSON
    const structured = {
      rawText: cleanedText,
      sections: sections,
      metadata: {
        pages: data.numpages,
        extractedAt: new Date().toISOString(),
      }
    };

    fs.writeFileSync(OUTPUT_JSON, JSON.stringify(structured, null, 2), 'utf-8');
    console.log(`✓ Structured data saved to: ${OUTPUT_JSON}`);

    // Display summary
    console.log('\n=== Extraction Summary ===');
    console.log(`Total characters: ${data.text.length}`);
    console.log(`Total pages: ${data.numpages}`);
    console.log(`Sections detected: ${sections.length}`);
    console.log('\nFirst few sections:');
    sections.slice(0, 5).forEach((section, i) => {
      console.log(`  ${i + 1}. ${section.heading.substring(0, 60)}...`);
    });

    console.log('\n✓ Extraction complete!');
    console.log('\nNext steps:');
    console.log('1. Review the structured JSON file');
    console.log('2. Manually refine sections if needed');
    console.log('3. Add the content to src/data/pub4012.ts');

    return structured;
  } catch (error) {
    console.error('✗ Error extracting PDF:', error);
    if (error.stack) {
      console.error(error.stack);
    }
    process.exit(1);
  }
}

// Run extraction
extractPDF().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
