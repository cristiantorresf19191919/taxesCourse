import fitz  # PyMuPDF library
import os

pdf_file = "p4491.pdf"
print(f"Opening PDF: {pdf_file}")
doc = fitz.open(pdf_file)
print(f"PDF has {len(doc)} pages")

# Create an HTML file
with open("full_guide_p4491.html", "w", encoding="utf-8") as f:
    # Write basic HTML header
    f.write("<html><head><style>body{font-family:sans-serif;}</style></head><body>")
    
    for page_num, page in enumerate(doc, 1):
        if page_num % 10 == 0:
            print(f"Processing page {page_num}/{len(doc)}...")
        # get_text("html") keeps layout and images!
        # It embeds images as base64 (so no separate image files needed, but file will be large)
        html_content = page.get_text("html")
        f.write(html_content)
        f.write("<hr>") # Add a line between pages
        
    f.write("</body></html>")

print("Done! Open full_guide.html")