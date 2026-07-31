import fitz  # PyMuPDF

pdf_path = r"c:\Users\Admin\Documents\Certicode\Group task\Documents for the team\CertiCode-Academy-Project-Charter (1).pdf"
doc = fitz.open(pdf_path)

text = ""
for page in doc:
    text += page.get_text()

output_path = r"c:\Users\Admin\Documents\Certicode\Group task\pdf_text.txt"
with open(output_path, "w", encoding="utf-8") as f:
    f.write(text)

print("Done! Extracted text from", len(doc), "pages")
doc.close()
