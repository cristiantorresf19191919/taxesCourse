# Automatic PDF Extraction

Extract text from IRS publications (e.g. Publication 4012, 4491) automatically. Output goes to `src/data/<basename>_extracted.txt`.

---

## Option 1: Node.js (npm)

1. Install deps (includes `pdf-parse`):
   ```bash
   npm install
   ```

2. Run extraction:
   ```bash
   npm run extract-pdf
   ```
   This looks for `~/Downloads/p4012.pdf` and `~/Downloads/p4491.pdf` and extracts both.

3. Or extract a specific PDF:
   ```bash
   npm run extract-pdf:4012
   npm run extract-pdf:4491
   node scripts/extract_pdf.js path/to/any.pdf
   node scripts/extract_pdf.js p4012 p4491
   ```

---

## Option 2: Python

1. Install a PDF library:
   ```bash
   pip install PyPDF2
   # OR
   pip install pdfplumber
   ```

2. Run extraction:
   ```bash
   python scripts/extract_p4012_pdf.py
   ```
   Defaults: `~/Downloads/p4012.pdf`, `~/Downloads/p4491.pdf`.

3. Or pass paths:
   ```bash
   python scripts/extract_p4012_pdf.py path/to/file.pdf
   python scripts/extract_p4012_pdf.py p4012 p4491
   ```

---

## Output

- **Location:** `src/data/<basename>_extracted.txt` (e.g. `p4012_extracted.txt`, `p4491_extracted.txt`)
- Use the extracted text to populate `pub4012.ts` / `pub4491` content, then structure into `sections` with EN/ES translations.

## Content structure for app

```typescript
sections: [
  { heading: "Section Title", content: "...", subsections: [...] }
]
```

Abbreviations are picked up automatically by the `Abbreviation` component.
