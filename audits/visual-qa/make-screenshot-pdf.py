import json
from pathlib import Path

from PIL import Image
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[2]
RESULTS = ROOT / "audits" / "visual-qa" / "rendered-qa-result.json"
OUTPUT_DIR = ROOT / "output" / "pdf"
OUTPUT = OUTPUT_DIR / "clinical-pathway-screenshots.pdf"


def fit_rect(image_width, image_height, box_width, box_height):
    scale = min(box_width / image_width, box_height / image_height)
    return image_width * scale, image_height * scale


def draw_header(pdf, title, page_number, page_width, page_height):
    pdf.setFillColor(colors.HexColor("#1f2f2a"))
    pdf.setFont("Helvetica-Bold", 13)
    pdf.drawString(18 * mm, page_height - 16 * mm, title)
    pdf.setFillColor(colors.HexColor("#68756f"))
    pdf.setFont("Helvetica", 9)
    pdf.drawRightString(page_width - 18 * mm, page_height - 16 * mm, f"Clinical Pathway screenshot audit - {page_number}")
    pdf.setStrokeColor(colors.HexColor("#d8dfda"))
    pdf.line(18 * mm, page_height - 20 * mm, page_width - 18 * mm, page_height - 20 * mm)


def main():
    data = json.loads(RESULTS.read_text())
    screenshots = data["screenshots"]
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    page_width, page_height = landscape(A4)
    pdf = canvas.Canvas(str(OUTPUT), pagesize=(page_width, page_height))
    box_x = 18 * mm
    box_y = 16 * mm
    box_width = page_width - 36 * mm
    box_height = page_height - 42 * mm

    for index, item in enumerate(screenshots, start=1):
        title = item["name"].replace("-", " ").title()
        path = Path(item["file"])
        if not path.exists():
            raise FileNotFoundError(path)
        with Image.open(path) as image:
            width, height = image.size
        draw_header(pdf, title, index, page_width, page_height)
        draw_width, draw_height = fit_rect(width, height, box_width, box_height)
        draw_x = box_x + (box_width - draw_width) / 2
        draw_y = box_y + (box_height - draw_height) / 2
        pdf.setStrokeColor(colors.HexColor("#d8dfda"))
        pdf.setLineWidth(0.8)
        pdf.rect(draw_x - 2 * mm, draw_y - 2 * mm, draw_width + 4 * mm, draw_height + 4 * mm)
        pdf.drawImage(str(path), draw_x, draw_y, width=draw_width, height=draw_height, preserveAspectRatio=True, mask="auto")
        pdf.showPage()

    pdf.save()
    print(OUTPUT)


if __name__ == "__main__":
    main()
