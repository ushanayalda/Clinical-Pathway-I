from pathlib import Path

import pypdfium2 as pdfium


ROOT = Path(__file__).resolve().parents[2]
PDF_PATH = ROOT / "output" / "pdf" / "clinical-pathway-screenshots.pdf"
OUT_DIR = ROOT / "tmp" / "pdf-rendered"
TARGETS = [0, 13, 27]


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    document = pdfium.PdfDocument(str(PDF_PATH))
    for page_index in TARGETS:
        page = document[page_index]
        image = page.render(scale=1.5).to_pil()
        path = OUT_DIR / f"pdf-page-{page_index + 1}.png"
        image.save(path)
        print(path)


if __name__ == "__main__":
    main()
