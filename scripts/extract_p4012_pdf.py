#!/usr/bin/env python3
"""
Extract text from any PDF automatically.
Usage:
  python scripts/extract_p4012_pdf.py [path/to/file.pdf]
  python scripts/extract_p4012_pdf.py              # defaults: ~/Downloads/p4012.pdf, p4491.pdf
  python scripts/extract_p4012_pdf.py p4012 p4491  # by basename from Downloads

Output: src/data/<basename>_extracted.txt
"""
import sys
from pathlib import Path

try:
    import PyPDF2
    HAS_PYPDF2 = True
except ImportError:
    HAS_PYPDF2 = False
try:
    import pdfplumber
    HAS_PDFPLUMBER = True
except ImportError:
    HAS_PDFPLUMBER = False

DOWNLOADS = Path.home() / "Downloads"
DEFAULT_PDFS = ["p4012.pdf", "p4491.pdf"]
OUT_DIR = Path(__file__).resolve().parent.parent / "src" / "data"


def extract_with_pypdf2(pdf_path):
    text = ""
    with open(pdf_path, "rb") as f:
        reader = PyPDF2.PdfReader(f)
        for i, page in enumerate(reader.pages):
            text += f"\n\n--- Page {i + 1} ---\n\n"
            text += page.extract_text() or ""
    return text


def extract_with_pdfplumber(pdf_path):
    text = ""
    with pdfplumber.open(pdf_path) as pdf:
        for i, page in enumerate(pdf.pages):
            text += f"\n\n--- Page {i + 1} ---\n\n"
            text += (page.extract_text() or "")
    return text


def resolve_pdf(arg):
    p = Path(arg)
    if p.is_absolute():
        return p
    with_ext = arg if arg.endswith(".pdf") else f"{arg}.pdf"
    from_cwd = Path.cwd() / with_ext
    if from_cwd.exists():
        return from_cwd
    return DOWNLOADS / Path(with_ext).name


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    if HAS_PYPDF2:
        extract = extract_with_pypdf2
        lib = "PyPDF2"
    elif HAS_PDFPLUMBER:
        extract = extract_with_pdfplumber
        lib = "pdfplumber"
    else:
        print("Install: pip install PyPDF2  or  pip install pdfplumber")
        return 1

    args = sys.argv[1:]
    if not args:
        pdfs = [DOWNLOADS / n for n in DEFAULT_PDFS if (DOWNLOADS / n).exists()]
        if not pdfs:
            print("No PDFs in ~/Downloads. Usage: python scripts/extract_p4012_pdf.py [path | p4012 | p4491 ...]")
            return 1
    else:
        pdfs = []
        for a in args:
            r = resolve_pdf(a)
            if r.exists():
                pdfs.append(r)
            else:
                print(f"Skip (not found): {r}")

    if not pdfs:
        return 1

    print(f"Using {lib}. Extracting {len(pdfs)} PDF(s)...\n")
    for pdf_path in pdfs:
        out = OUT_DIR / f"{pdf_path.stem}_extracted.txt"
        try:
            text = extract(pdf_path)
            out.write_text(text, encoding="utf-8")
            print(f"  {pdf_path.name} -> {out.relative_to(Path.cwd())} ({len(text)} chars)")
        except Exception as e:
            print(f"  {pdf_path.name}: {e}")
    print("\nDone.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
