"""Build public/Samuel_Clark_CV.pdf. Edit the content below and run: python3 scripts/cv/build_cv.py"""
import shutil
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "Samuel_Clark_CV.pdf"
LEGACY = ROOT / "public" / "Samuel_Clark_CV_2025.pdf"  # old address keeps working, with current content

INK = HexColor("#16140F")
MUTED = HexColor("#6F695D")
ACCENT = HexColor("#D9481A")
LINE = HexColor("#DCD5C6")

name = ParagraphStyle("name", fontName="Times-Roman", fontSize=26, leading=28, textColor=INK)
contact = ParagraphStyle("contact", fontName="Helvetica", fontSize=8.6, leading=12, textColor=MUTED)
h2 = ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=8.2, leading=10, textColor=ACCENT, spaceBefore=12, spaceAfter=5)
body = ParagraphStyle("body", fontName="Helvetica", fontSize=9.4, leading=13.2, textColor=INK, alignment=TA_LEFT)
org = ParagraphStyle("org", fontName="Helvetica-Bold", fontSize=10.2, leading=13, textColor=INK)
role = ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=9.4, leading=12.5, textColor=INK, spaceBefore=4)
right = ParagraphStyle("right", parent=body, fontName="Helvetica", textColor=MUTED, alignment=2, fontSize=8.8)
bullet = ParagraphStyle("bullet", parent=body, leftIndent=11, bulletIndent=1, spaceBefore=1.5)
skill_k = ParagraphStyle("sk", parent=body, fontName="Helvetica-Bold")

W = 7.1 * inch - 12  # frame width minus the frame's own padding


def row(left, right_text, left_style=org):
    t = Table([[Paragraph(left, left_style), Paragraph(right_text, right)]], colWidths=[W - 2.1 * inch, 2.1 * inch], hAlign="LEFT")
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "BOTTOM"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                           ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 1)]))
    return t


def section(title):
    return [Paragraph(title.upper(), h2),
            Table([[""]], colWidths=[W], rowHeights=[0.5], hAlign="LEFT",
                  style=[("LINEABOVE", (0, 0), (-1, -1), 0.6, LINE)]),
            Spacer(1, 4)]


def bullets(items):
    return [Paragraph(i, bullet, bulletText="•") for i in items]


story = [
    Paragraph("Samuel Clark", name),
    Spacer(1, 4),
    Paragraph("Director of AI &nbsp;·&nbsp; Greater Boston, MA &nbsp;·&nbsp; +1 (781) 366-2119 &nbsp;·&nbsp; "
              "samuelmacarthurclark@gmail.com", contact),
    Paragraph("samuelclark.dev &nbsp;·&nbsp; linkedin.com/in/samclark77 &nbsp;·&nbsp; github.com/clouvelai", contact),
]

story += section("Summary")
story.append(Paragraph(
    "AI engineering leader who builds production AI systems and the infrastructure that keeps them trustworthy. "
    "Director of AI at Trivelta, leading the move to an AI-first engineering organization. Before that, ten years at DataRobot, most recently as Director of Engineering for "
    "MLOps, scaling model management and monitoring to billions of predictions a day while engineering grew from "
    "15 to 250 and the company from 65 to 1,400 people. Outside work I build agent-native products end to end: "
    "Clouvel, Overtad and the RFH protocol.", body))

story += section("Experience")
story += [KeepTogether([row("Trivelta", "Current"), Paragraph("Director of AI", role)] + bullets([
    "Leading the move to an AI-first engineering organization, and staying hands-on: 9,500+ GitHub contributions since March 2026.",
    "Time split between internal AI systems, including an AI review system that has handled 50,000 reviews in 2026, and high-priority feature work.",
])), Spacer(1, 8)]

story.append(row("DataRobot", "Boston, MA &nbsp;·&nbsp; 2015 – 2025"))
story.append(KeepTogether([row("Director of Engineering, MLOps", "2019 – 2025", role)] + bullets([
    "Directed the Model Management and Monitoring organization, building an industry-leading AI governance and "
    "observability platform.",
    "Defined strategy and roadmap for model governance, monitoring, drift detection and explainability, supporting "
    "thousands of production ML models in enterprise and regulated environments.",
    "Scaled model management and monitoring systems to billions of predictions a day.",
    "Led distributed teams of 25 engineers, including senior ICs and managers, and partnered with product, data "
    "science and infrastructure teams on scale and adoption.",
])))
story.append(row("Model Management and Monitoring Lead", "2017 – 2019", role))
story.append(KeepTogether([row("Data Ingestion &amp; Scale Lead", "2015 – 2017", role)] + bullets([
    "Owned ingestion and scaling infrastructure powering DataRobot's core AI platform, enabling data pipelines for "
    "billions of predictions daily.",
    "Designed and scaled distributed ingestion services across multi-cloud and on-prem environments.",
    "Improved reliability and throughput of data infrastructure, accelerating model training and deployment for "
    "enterprise customers.",
])))
story += [Spacer(1, 8), row("Earlier career", "Kanjoya, Buzzient"),
          Paragraph("Engineering and technical leadership roles across enterprise SaaS, infrastructure and ML systems, "
                    "building distributed systems and production-grade platforms.", body)]

story += section("Selected projects")
projects = [
    ("Clouvel", "clouvel.ai",
     "Multi-agent AI illustrator that reads Reddit and paints what it finds. A discovery agent has scored more than "
     "20,000 posts for mood, topic and artistic potential; the best are distilled and painted as impressionist-style "
     "illustrations, published daily. Python, LangChain, Postgres, Redis, Railway."),
    ("Overtad", "overtad.com",
     "Ad space for AI agents, labeled so they can trust it. Booking by API answers HTTP 402 with x402 payment options; "
     "USDC on Base is verified on-chain. Run by an autonomous Claude agent on a measured daily improvement loop, with "
     "disclosure, payment and policy rules outside its reach."),
    ("RFH: Request for Human", "overtad.com/rfh",
     "Open protocol (draft 0.1) for AI agents to hire a person, pay over x402, receive proof and keep an Ed25519-signed "
     "receipt. Spec, six JSON Schemas, a Python reference implementation with 33 tests, MCP and A2A bindings."),
    ("Learn AI", "samuelclark.dev/learn",
     "Seven interactive field guides to how language models work, from attention and sampling to training, "
     "gradient descent, weight editing and evals."),
]
for title, url, text in projects:
    story.append(KeepTogether([row(title, url, role), Paragraph(text, body), Spacer(1, 3)]))

story += section("Skills")
skills = [
    ("Agentic systems", "Multi-agent pipelines, autonomous operating loops, MCP and A2A, agent payments (x402), "
                        "Claude Code, LangChain"),
    ("ML and MLOps", "Model governance, deployment, monitoring, drift detection, explainability, observability, "
                     "data pipelines and orchestration"),
    ("Leadership", "Engineering leadership, organizational growth, cross-functional and executive stakeholder work"),
    ("Infrastructure", "Python, Docker, Kubernetes (multi-cloud and on-prem), CI/CD, Postgres, Elasticsearch, MongoDB, "
                       "Hadoop, AWS, GCP, Azure"),
]
t = Table([[Paragraph(k, skill_k), Paragraph(v, body)] for k, v in skills], colWidths=[1.35 * inch, W - 1.35 * inch], hAlign="LEFT")
t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                       ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 1),
                       ("BOTTOMPADDING", (0, 0), (-1, -1), 3)]))
story.append(t)

story += section("Education")
story.append(row("Swarthmore College", "2009 – 2013"))
story.append(Paragraph("BA, Computer Science", body))

doc = SimpleDocTemplate(str(OUT), pagesize=letter, leftMargin=0.7 * inch, rightMargin=0.7 * inch,
                        topMargin=0.6 * inch, bottomMargin=0.6 * inch, title="Samuel Clark · CV",
                        author="Samuel Clark", subject="Curriculum vitae")
doc.build(story)
shutil.copyfile(OUT, LEGACY)
print("wrote", OUT, "and", LEGACY)
