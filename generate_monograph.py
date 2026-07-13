#!/usr/bin/env python3
"""
Generate publication-grade Sikhism monograph PDF via WeasyPrint.
Modular content is imported from monograph/content/ and assembled into HTML.
"""

from pathlib import Path

from weasyprint import HTML, CSS

from monograph.diagrams import (
    COLONIAL_TABLE,
    COMPARATIVE_SVG,
    GURU_TABLE,
    HARMANDIR_SVG,
    KHalsa_SVG,
    MIRI_PIRI_SVG,
    SCRIPTURE_TABLE,
    SECT_TABLE,
    TIMELINE_SVG,
)
from monograph.content.introduction import INTRODUCTION
from monograph.content.gurus_part1 import GURU_NANAK, GURU_ANGAD
from monograph.content.gurus_part2 import (
    GURU_AMAR_DAS,
    GURU_RAM_DAS,
    GURU_ARJAN,
)
from monograph.content.gurus_part3 import (
    GURU_HARGOBIND,
    GURU_HAR_RAI,
    GURU_HAR_KRISHAN,
    GURU_TEGH_BAHADUR,
    GURU_GOBIND_SINGH,
)
from monograph.content.parts_2_3_4 import PART2_THEOLOGY, PART3_SECTS, PART4_MODERN
from monograph.content.supplement import SUPPLEMENTARY_SECTIONS
from monograph.content.expansion import (
    EXPANSION_NANAK,
    EXPANSION_ANGAD,
    EXPANSION_AMAR,
    EXPANSION_ARJAN,
    EXPANSION_HARGOBIND,
    EXPANSION_GOBIND,
    EXPANSION_THEOLOGY,
    EXPANSION_SECTS,
    EXPANSION_MODERN,
)

OUTPUT_PDF = Path(__file__).parent / "sikhism_ultimate_monograph.pdf"

CSS_STYLES = """
@page {
    size: A4;
    margin: 24mm 22mm 26mm 22mm;
    background-color: #fdfbf7;
    @bottom-right {
        content: counter(page);
        font-family: "DejaVu Serif", Georgia, serif;
        font-size: 9pt;
        color: #b38f43;
    }
    @bottom-left {
        content: "Sikhism: History, Theology, and Structural Mutation";
        font-family: "DejaVu Serif", Georgia, serif;
        font-size: 8pt;
        color: #1a2a3a;
        font-style: italic;
    }
}

@page :first {
    @bottom-left { content: none; }
    @bottom-right { content: none; }
}

* {
    box-sizing: border-box;
}

html {
    background-color: #fdfbf7;
}

body {
    font-family: "DejaVu Serif", "Liberation Serif", Georgia, "Times New Roman", serif;
    font-size: 11.5pt;
    line-height: 1.85;
    color: #2b261f;
    text-align: justify;
    hyphens: auto;
    margin: 0;
    padding: 0;
}

.cover-page {
    page-break-after: always;
    text-align: center;
    padding-top: 55mm;
    min-height: 240mm;
}

.cover-ornament {
    width: 120px;
    height: 4px;
    background: linear-gradient(90deg, transparent, #b38f43, transparent);
    margin: 2em auto;
}

.cover-title {
    font-size: 28pt;
    color: #1a2a3a;
    font-weight: normal;
    letter-spacing: 0.04em;
    line-height: 1.35;
    margin: 0.5em 0;
}

.cover-subtitle {
    font-size: 14pt;
    color: #b38f43;
    font-style: italic;
    margin: 1.5em 2em;
    line-height: 1.6;
}

.cover-meta {
    font-size: 11pt;
    color: #2b261f;
    margin-top: 4em;
}

.toc-page {
    page-break-after: always;
}

.toc-page h2 {
    color: #1a2a3a;
    border-bottom: 2px solid #b38f43;
    padding-bottom: 0.3em;
}

.toc-list {
    list-style: none;
    padding: 0;
    line-height: 2.2;
}

.toc-list li {
    border-bottom: 1px dotted #d4c4a8;
}

.toc-part {
    font-weight: bold;
    color: #1a2a3a;
    margin-top: 1em;
}

.chapter {
    page-break-before: always;
}

.chapter-title {
    font-size: 18pt;
    color: #1a2a3a;
    border-bottom: 3px solid #b38f43;
    padding-bottom: 0.25em;
    margin-top: 0;
    margin-bottom: 0.8em;
    line-height: 1.3;
}

.section-subtitle {
    font-size: 13pt;
    color: #b38f43;
    font-weight: normal;
    font-style: italic;
    margin-top: 1.5em;
    margin-bottom: 0.6em;
}

h3.section-subtitle {
    font-size: 12pt;
}

p {
    text-indent: 1.5em;
    margin: 0 0 0.65em 0;
    orphans: 3;
    widows: 3;
}

p.first-paragraph {
    text-indent: 0;
}

p.first-paragraph::first-letter {
    font-size: 2.4em;
    float: left;
    line-height: 0.85;
    padding-right: 0.08em;
    color: #b38f43;
    font-weight: bold;
}

.diagram-container {
    margin: 1.8em 0;
    text-align: center;
    page-break-inside: avoid;
}

svg.diagram {
    max-width: 100%;
    height: auto;
}

.data-table {
    width: 100%;
    border-collapse: collapse;
    margin: 1.5em 0;
    font-size: 10pt;
    line-height: 1.5;
    page-break-inside: avoid;
}

.data-table caption {
    caption-side: top;
    font-weight: bold;
    color: #1a2a3a;
    padding-bottom: 0.5em;
    text-align: left;
    font-size: 10.5pt;
}

.data-table th {
    background-color: #1a2a3a;
    color: #fdfbf7;
    padding: 0.5em 0.6em;
    text-align: left;
}

.data-table td {
    padding: 0.45em 0.6em;
    border-bottom: 1px solid #d4c4a8;
    vertical-align: top;
}

.data-table tr:nth-child(even) td {
    background-color: #f5f0e8;
}

.blockquote {
    margin: 1.2em 2em;
    padding: 0.8em 1.2em;
    border-left: 4px solid #b38f43;
    background-color: #f5f0e8;
    font-style: italic;
    text-indent: 0;
}

.part-divider {
    page-break-before: always;
    text-align: center;
    padding-top: 80mm;
}

.part-divider h1 {
    font-size: 24pt;
    color: #1a2a3a;
    letter-spacing: 0.1em;
}

.part-divider .part-line {
    width: 80px;
    height: 3px;
    background: #b38f43;
    margin: 1.5em auto;
}

.bibliography p {
    text-indent: 0;
    padding-left: 2em;
    text-indent: -2em;
    margin-bottom: 0.5em;
    font-size: 10.5pt;
}
"""


def build_html() -> str:
    """Assemble full HTML document from modular content."""
    chapters = [
        ("intro", "Introduction", INTRODUCTION, None),
        ("nanak", "Guru Nanak", GURU_NANAK + EXPANSION_NANAK, TIMELINE_SVG),
        ("angad", "Guru Angad", GURU_ANGAD + EXPANSION_ANGAD, None),
        ("amar", "Guru Amar Das", GURU_AMAR_DAS + EXPANSION_AMAR, None),
        ("ramdas", "Guru Ram Das", GURU_RAM_DAS, HARMANDIR_SVG),
        ("arjan", "Guru Arjan", GURU_ARJAN + EXPANSION_ARJAN, GURU_TABLE),
        ("hargobind", "Guru Hargobind", GURU_HARGOBIND + EXPANSION_HARGOBIND, MIRI_PIRI_SVG),
        ("harrai", "Guru Har Rai", GURU_HAR_RAI, None),
        ("harkrishan", "Guru Har Krishan", GURU_HAR_KRISHAN, None),
        ("tegh", "Guru Tegh Bahadur", GURU_TEGH_BAHADUR, None),
        ("gobind", "Guru Gobind Singh", GURU_GOBIND_SINGH + EXPANSION_GOBIND, KHalsa_SVG),
        ("theology", "Comparative Theology", PART2_THEOLOGY + EXPANSION_THEOLOGY, COMPARATIVE_SVG),
        ("sects", "Sectarian Spectrum", PART3_SECTS + EXPANSION_SECTS, SECT_TABLE),
        ("modern", "Modern Era", PART4_MODERN + EXPANSION_MODERN, COLONIAL_TABLE),
    ]

    chapter_html = []
    for _id, _title, content, diagram in chapters:
        diagram_block = ""
        if diagram:
            diagram_block = f'<div class="diagram-container">{diagram}</div>'
        chapter_html.append(
            f'<section class="chapter" id="{_id}">{content}{diagram_block}</section>'
        )

    # Add supplementary sections for depth
    chapter_html.append(
        f'<section class="chapter" id="supplement">{SUPPLEMENTARY_SECTIONS}'
        f'<div class="diagram-container">{SCRIPTURE_TABLE}</div></section>'
    )

    chapters_body = "\n".join(chapter_html)

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8"/>
    <title>Sikhism: History, Theology, and Structural Mutation</title>
</head>
<body>

<div class="cover-page">
    <div class="cover-ornament"></div>
    <h1 class="cover-title">Sikhism:<br/>History, Comparative Theology,<br/>and Structural Mutation</h1>
    <div class="cover-ornament"></div>
    <p class="cover-subtitle">An Academic Monograph on the Ten Gurus, Gurmat Revelation,<br/>
    Sectarian Diversity, and the Khalsa Transformation</p>
    <p class="cover-meta">Publication-Grade Historical &amp; Theological Analysis<br/>
    Generated Monograph · 2026</p>
</div>

<div class="toc-page">
    <h2>Table of Contents</h2>
    <ul class="toc-list">
        <li class="toc-part">Part I — The Crucible &amp; Guru Biographies</li>
        <li>Introduction and Methodological Framework</li>
        <li>Chapter I: Guru Nanak Dev Ji</li>
        <li>Chapter II: Guru Angad Dev Ji</li>
        <li>Chapter III: Guru Amar Das Ji</li>
        <li>Chapter IV: Guru Ram Das Ji</li>
        <li>Chapter V: Guru Arjan Dev Ji</li>
        <li>Chapter VI: Guru Hargobind Ji</li>
        <li>Chapter VII: Guru Har Rai Ji</li>
        <li>Chapter VIII: Guru Har Krishan Ji</li>
        <li>Chapter IX: Guru Tegh Bahadur Ji</li>
        <li>Chapter X: Guru Gobind Singh Ji</li>
        <li class="toc-part">Part II — Advanced Comparative Theology</li>
        <li>Hinduism, Islam, Buddhism, and Judaism</li>
        <li class="toc-part">Part III — The Sectarian Spectrum</li>
        <li>Udasis, Nirmalas, Nihangs, Namdharis, Nirankaris</li>
        <li class="toc-part">Part IV — Historical Mutation &amp; Modern Era</li>
        <li>Colonial Codification to Global Diaspora</li>
        <li>Supplementary Historical Essays &amp; Bibliography</li>
    </ul>
</div>

<div class="part-divider">
    <h1>PART I</h1>
    <div class="part-line"></div>
    <p style="font-size:14pt;color:#b38f43;font-style:italic;">The Crucible &amp; Detailed Guru Biographies</p>
</div>

{chapters_body}

</body>
</html>"""


def generate_pdf(output_path: Path = OUTPUT_PDF) -> Path:
    """Compile HTML to PDF using WeasyPrint."""
    html_content = build_html()
    html_doc = HTML(string=html_content, base_url=str(Path(__file__).parent))
    css = CSS(string=CSS_STYLES)
    html_doc.write_pdf(str(output_path), stylesheets=[css])
    return output_path


if __name__ == "__main__":
    out = generate_pdf()
    print(f"Generated: {out}")
    print(f"Size: {out.stat().st_size / 1024:.1f} KB")
