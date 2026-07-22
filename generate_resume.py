#!/usr/bin/env python3
"""Generate Himanshu Singh 1-page ATS-friendly resume PDF."""

from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Table,
    TableStyle,
    HRFlowable,
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT, TA_JUSTIFY

OUTPUT = "/Users/user/Desktop/portfolio/Himanshu_Singh_Resume.pdf"

INK = HexColor("#111111")
MUTED = HexColor("#333333")
RULE = HexColor("#222222")

PAGE_W, PAGE_H = letter
MARGIN = 0.45 * inch


def build_styles():
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name="Name", fontName="Helvetica-Bold", fontSize=16, leading=18, textColor=INK, alignment=TA_CENTER, spaceAfter=2))
    styles.add(ParagraphStyle(name="Tagline", fontName="Helvetica", fontSize=9, leading=11, textColor=MUTED, alignment=TA_CENTER, spaceAfter=3))
    styles.add(ParagraphStyle(name="Contact", fontName="Helvetica", fontSize=8, leading=10, textColor=MUTED, alignment=TA_CENTER, spaceAfter=2))
    styles.add(ParagraphStyle(name="Section", fontName="Helvetica-Bold", fontSize=10, leading=12, textColor=INK, spaceBefore=6, spaceAfter=2, alignment=TA_LEFT))
    styles.add(ParagraphStyle(name="Body", fontName="Helvetica", fontSize=8.5, leading=10.5, textColor=INK, alignment=TA_JUSTIFY, spaceAfter=2))
    styles.add(ParagraphStyle(name="RoleTitle", fontName="Helvetica-Bold", fontSize=9, leading=11, textColor=INK, spaceBefore=3, spaceAfter=0))
    styles.add(ParagraphStyle(name="RoleMeta", fontName="Helvetica", fontSize=8, leading=10, textColor=MUTED, spaceAfter=1))
    styles.add(ParagraphStyle(name="ResumeBullet", fontName="Helvetica", fontSize=8.4, leading=10.4, textColor=INK, leftIndent=10, firstLineIndent=-8, spaceAfter=1.2, alignment=TA_LEFT))
    styles.add(ParagraphStyle(name="SkillLine", fontName="Helvetica", fontSize=8.3, leading=10.3, textColor=INK, spaceAfter=1))
    styles.add(ParagraphStyle(name="ProjectTitle", fontName="Helvetica-Bold", fontSize=8.5, leading=10.5, textColor=INK, spaceBefore=2, spaceAfter=0))
    styles.add(ParagraphStyle(name="Small", fontName="Helvetica", fontSize=8.2, leading=10.2, textColor=INK, spaceAfter=1))
    return styles


def link(url, label):
    return f'<link href="{url}" color="#0B57D0"><u>{label}</u></link>'


def section_rule():
    return HRFlowable(width="100%", thickness=0.8, color=RULE, spaceBefore=0, spaceAfter=3)


def role_header(styles, title, company, dates):
    left = Paragraph(f"{title} | {company}", styles["RoleTitle"])
    right = Paragraph(dates, ParagraphStyle("DateRight", parent=styles["RoleMeta"], alignment=TA_RIGHT, fontName="Helvetica-Bold", fontSize=8, textColor=MUTED))
    t = Table([[left, right]], colWidths=[5.7 * inch, 1.8 * inch])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "BOTTOM"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 1)]))
    return t


def bullet(text, styles):
    return Paragraph(f"• {text}", styles["ResumeBullet"])


def build():
    styles = build_styles()
    doc = SimpleDocTemplate(OUTPUT, pagesize=letter, leftMargin=MARGIN, rightMargin=MARGIN, topMargin=0.38 * inch, bottomMargin=0.35 * inch, title="Himanshu Singh — Backend Software Engineer Resume", author="Himanshu Singh")
    story = []

    story.append(Paragraph("HIMANSHU SINGH", styles["Name"]))
    story.append(Paragraph("Backend Software Engineer | Node.js · TypeScript · Microservices · AWS", styles["Tagline"]))
    contact = (
        f'Noida, India | himanshu6306singh@gmail.com | +91-6306661616 | '
        f'{link("https://www.linkedin.com/in/himanshu-singh-699575251/", "LinkedIn")} | '
        f'{link("https://github.com/himanshu6306singh", "GitHub")} | '
        f'{link("https://gitlab.appinvent.in/himanshu.singh2", "GitLab")} | '
        f'{link("https://www.npmjs.com/~himanshuusinghh", "npm")}'
    )
    story.append(Paragraph(contact, styles["Contact"]))

    story.append(Paragraph("SUMMARY", styles["Section"]))
    story.append(section_rule())
    story.append(Paragraph(
        "Backend Software Engineer with 1+ years of experience building and operating production Node.js/TypeScript "
        "microservices on AWS. Delivered event-driven APIs, caching layers, and third-party integrations using PostgreSQL, "
        "MongoDB, Redis, RabbitMQ, and Kafka. Strong ownership across payments and high-traffic consumer backends; publish "
        f'and maintain an open-source risk engine on npm ({link("https://www.npmjs.com/package/guardian-risk", "guardian-risk")}, 1,000+ downloads).',
        styles["Body"],
    ))

    story.append(Paragraph("SKILLS", styles["Section"]))
    story.append(section_rule())
    for line in [
        "<b>Languages:</b> TypeScript, JavaScript, Node.js, SQL, Java",
        "<b>Backend &amp; APIs:</b> NestJS, Express.js, REST, gRPC, JWT, RBAC, Axios",
        "<b>Architecture:</b> Microservices, Event-Driven Systems, Asynchronous Processing, API Design",
        "<b>Cloud / DevOps:</b> AWS (Lambda, S3, SES, ECS Fargate, Secrets Manager), Docker, CI/CD, Kubernetes",
        "<b>Data &amp; Messaging:</b> PostgreSQL, MongoDB, Redis, RabbitMQ, Apache Kafka, Query Optimization, Indexing",
        "<b>Observability:</b> Grafana, Datadog, Swagger/OpenAPI, Git, Postman",
    ]:
        story.append(Paragraph(line, styles["SkillLine"]))

    story.append(Paragraph("PROFESSIONAL EXPERIENCE", styles["Section"]))
    story.append(section_rule())
    story.append(role_header(styles, "Software Engineer (Node.js Backend)", "Appinventiv Technologies", "Sept 2025 – Present"))
    for b in [
        "Built and owned production REST APIs for scheduling, workflow, payments, receipts, and admin modules using Node.js, TypeScript, Express, and PostgreSQL; integrated SOAP/third-party master-data sync with upsert-by-code validation for data integrity.",
        "Designed Redis-backed session and RBAC caching so permission updates apply without forced re-login, cutting repeated DB lookups by ~40% on admin-heavy paths.",
        "Implemented an AWS Lambda + S3 ingestion pipeline for device-generated inspection files, automating result sync into the application and removing manual branch upload handling.",
        "Delivered customer and staff alerts via AWS SES and SMS/WhatsApp for confirmations, status changes, and receipts, improving status visibility across production flows.",
        "Built RabbitMQ consumers for post-payment receipt generation and streaming Excel exports; containerized services with Docker and shipped via CI/CD on AWS.",
        "Developed contest and gameplay microservices for live-match traffic using Node.js, Express, PostgreSQL, and Redis; tuned indexes and cache keys to keep p95 API latency under ~250 ms during peak concurrent load.",
        "Offloaded notifications and background jobs to RabbitMQ workers so gameplay-critical endpoints stayed responsive under concurrent live-match traffic.",
        "Used Grafana dashboards and structured logging to shorten production RCA on latency and error spikes; refined service boundaries and API contracts to ship features without breaking existing clients.",
    ]:
        story.append(bullet(b, styles))

    story.append(role_header(styles, "Software Trainee (Node.js Backend)", "Appinventiv Technologies", "Mar 2025 – Sept 2025"))
    for b in [
        "Built and maintained payment-platform backend services with Node.js, Express, MongoDB, and gRPC across auth, payment, and notification domains.",
        "Optimized hot MongoDB queries and payment API paths, improving response times on high-traffic endpoints and reducing timeout-prone calls.",
        "Integrated multiple third-party payment and verification APIs using Axios; used Kafka for asynchronous cross-service events and Redis for frequently accessed data.",
        "Debugged payment-flow and gRPC contract issues with structured logging and Grafana dashboards, improving reliability of critical payment paths.",
    ]:
        story.append(bullet(b, styles))

    story.append(Paragraph("PROJECTS", styles["Section"]))
    story.append(section_rule())
    story.append(Paragraph(
        f'Ekamdor — Decentralized Social Platform (AT Protocol) | '
        f'Live: {link("https://pds.ekamdor.social", "pds.ekamdor.social")} | '
        f'{link("https://github.com/EkamDor/backendService", "GitHub")}',
        styles["ProjectTitle"],
    ))
    story.append(bullet(
        "Collaborated in a team to design NestJS microservices (PDS, auth, posts) with gRPC internals, REST clients, "
        "Redis caching, queue workers for feed/sync jobs, PLC identity resolution, and Kubernetes deployment for HA.",
        styles,
    ))
    story.append(bullet(
        "Defined backend service boundaries and PostgreSQL indexing for feed/profile read paths; built async workers "
        "to offload feed generation and sync events from the main request path for cleaner testing and rollout readiness.",
        styles,
    ))

    story.append(Paragraph(
        f'guardian-risk — Open-Source Risk Decision Engine | {link("https://www.npmjs.com/package/guardian-risk", "npm")}',
        styles["ProjectTitle"],
    ))
    story.append(bullet(
        "Published a zero-dependency Node.js risk engine (signals → rules → score) plus 5 companion packages "
        "(browser, Express, logger, Redis, VPN); reached 1,000+ downloads in the first month and maintain versioning/docs end-to-end.",
        styles,
    ))

    story.append(Paragraph("EDUCATION", styles["Section"]))
    story.append(section_rule())
    edu_left = Paragraph("B.Tech, Information Technology — KIET Group of Institutions (AKTU) | CGPA: 7.8", styles["Small"])
    edu_right = Paragraph("2021 – 2025", ParagraphStyle("EduDate", parent=styles["Small"], alignment=TA_RIGHT, fontName="Helvetica-Bold"))
    edu_t = Table([[edu_left, edu_right]], colWidths=[6.0 * inch, 1.5 * inch])
    edu_t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    story.append(edu_t)

    story.append(Paragraph("ACHIEVEMENTS", styles["Section"]))
    story.append(section_rule())
    story.append(bullet(
        f'Published IEEE research paper: “A Comparative Study of Machine Learning Approaches for Emotion Recognition.” '
        f'({link("https://ieeexplore.ieee.org/document/10581056", "IEEE Xplore")})',
        styles,
    ))
    story.append(bullet("Solved 400+ Data Structures &amp; Algorithms problems across LeetCode, Coding Ninjas, and GeeksforGeeks.", styles))

    doc.build(story)
    print(f"Wrote {OUTPUT}")


if __name__ == "__main__":
    build()
