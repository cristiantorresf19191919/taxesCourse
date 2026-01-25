# Automatic PDF Extraction for Publication 4012

## Quick Start

Since `pdf-parse` needs to be installed but network access is currently restricted, here are the steps to extract the PDF content:

### Option 1: Using the Batch Script (Windows)

1. **When you have internet access**, double-click:
   ```
   scripts\install_and_extract.bat
   ```
   
   This will:
   - Install `pdf-parse` package
   - Extract text from `C:\Users\crist\Downloads\p4012.pdf`
   - Save to `src/data/p4012_extracted.txt`

### Option 2: Manual Steps

1. **Install pdf-parse** (when you have internet):
   ```bash
   npm install pdf-parse
   ```

2. **Extract the PDF**:
   ```bash
   npm run extract-pdf:4012
   ```

3. **Process and structure the content**:
   ```bash
   npm run process-p4012
   ```

4. **Review and add to pub4012.ts**:
   - Open `src/data/p4012_structured.json`
   - Review the sections
   - Copy relevant sections to `src/data/pub4012.ts` in the `sections` array

## What Gets Extracted

The extraction process will:
- Extract all text from the PDF
- Detect section headers automatically
- Structure content into sections
- Save both raw text and structured JSON

## Files Created

- `src/data/p4012_extracted.txt` - Raw extracted text
- `src/data/p4012_structured.json` - Structured sections ready for the app

## Adding Content to the App

Once extracted, add sections to `src/data/pub4012.ts`:

```typescript
sections: [
  {
    heading: "Section Title",
    content: "Section content with abbreviations like VITA, TCE, etc.",
    subsections: [
      {
        heading: "Subsection",
        content: "Subsection content"
      }
    ]
  }
]
```

**Note**: All abbreviations (VITA, TCE, QSR, etc.) will be automatically detected and made interactive by the `AbbreviationText` component!

## Language Support

Make sure to provide both English (`en`) and Spanish (`es`) versions. You can:
1. Extract the English PDF first
2. Use translation services or manual translation for Spanish
3. Add both to the `pub4012Content` object

## Troubleshooting

- **"pdf-parse not installed"**: Run `npm install pdf-parse` when you have internet
- **"PDF not found"**: Ensure the PDF is at `C:\Users\crist\Downloads\p4012.pdf`
- **Network errors**: The extraction requires internet only for installing the package. Once installed, it works offline.
