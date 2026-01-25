/**
 * Process extracted PDF text and structure it for pub4012.ts
 * 
 * This script takes the extracted text and helps structure it into sections
 * that can be added to the pub4012.ts file.
 * 
 * Run after extraction: node scripts/process_extracted_content.js
 */

const fs = require('fs');
const path = require('path');

const EXTRACTED_FILE = path.join(__dirname, '..', 'src', 'data', 'p4012_extracted.txt');
const OUTPUT_FILE = path.join(__dirname, '..', 'src', 'data', 'p4012_structured.json');

function cleanText(text) {
  // Remove excessive whitespace
  text = text.replace(/\n{3,}/g, '\n\n');
  // Remove page numbers (standalone numbers on lines)
  text = text.replace(/^\s*\d+\s*$/gm, '');
  // Remove headers/footers that might repeat
  text = text.replace(/Publication\s+4012/gi, '');
  return text.trim();
}

function detectSections(text) {
  const lines = text.split('\n');
  const sections = [];
  let currentSection = null;
  let currentContent = [];
  let inTable = false;

  const sectionPatterns = [
    /^[A-Z][A-Z\s]{15,}$/, // All caps headers
    /^\d+\.\s+[A-Z]/, // Numbered sections like "1. Introduction"
    /^[A-Z][a-z]+(\s+[A-Z][a-z]+)*:?$/, // Title case headers
    /^[A-Z][^a-z]{10,}$/, // Mixed case but mostly caps
  ];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    if (line.length === 0) {
      if (currentContent.length > 0) {
        currentContent.push('');
      }
      continue;
    }

    // Check if this looks like a section header
    const isHeader = sectionPatterns.some(pattern => pattern.test(line)) && 
                     line.length < 100 && 
                     !line.includes('  ') && // Not a paragraph
                     i < lines.length - 1 && // Not the last line
                     lines[i + 1]?.trim().length > 0; // Has content after

    if (isHeader) {
      // Save previous section
      if (currentSection && currentContent.length > 0) {
        const content = currentContent.join('\n').trim();
        if (content.length > 50) { // Only add sections with substantial content
          sections.push({
            heading: currentSection,
            content: content,
          });
        }
      }
      // Start new section
      currentSection = line.replace(/^[\d.]+/, '').trim(); // Remove leading numbers
      currentContent = [];
    } else {
      currentContent.push(line);
    }
  }

  // Add last section
  if (currentSection && currentContent.length > 0) {
    const content = currentContent.join('\n').trim();
    if (content.length > 50) {
      sections.push({
        heading: currentSection,
        content: content,
      });
    }
  }

  return sections;
}

function main() {
  if (!fs.existsSync(EXTRACTED_FILE)) {
    console.error(`✗ Extracted file not found: ${EXTRACTED_FILE}`);
    console.error('Please run: npm run extract-pdf:4012');
    process.exit(1);
  }

  console.log('Reading extracted text...');
  const rawText = fs.readFileSync(EXTRACTED_FILE, 'utf-8');
  console.log(`✓ Read ${rawText.length} characters`);

  console.log('\nCleaning and structuring content...');
  const cleanedText = cleanText(rawText);
  const sections = detectSections(cleanedText);

  console.log(`✓ Detected ${sections.length} sections`);

  const structured = {
    metadata: {
      extractedAt: new Date().toISOString(),
      totalCharacters: cleanedText.length,
      sectionCount: sections.length,
    },
    sections: sections,
  };

  // Save structured data
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(structured, null, 2), 'utf-8');
  console.log(`✓ Saved structured data to: ${OUTPUT_FILE}`);

  // Display summary
  console.log('\n=== Content Summary ===');
  console.log(`Total sections: ${sections.length}`);
  console.log('\nSection headings:');
  sections.forEach((section, i) => {
    const preview = section.content.substring(0, 80).replace(/\n/g, ' ');
    console.log(`  ${i + 1}. ${section.heading}`);
    console.log(`     Preview: ${preview}...`);
  });

  console.log('\n✓ Processing complete!');
  console.log('\nNext steps:');
  console.log('1. Review the structured JSON file');
  console.log('2. Manually refine sections if needed');
  console.log('3. Copy sections to src/data/pub4012.ts');
}

main();
