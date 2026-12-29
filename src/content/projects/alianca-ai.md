---
title: "Aliança Consulting"
description: "AI News Curation Pipeline"
publishDate: 2026-12-20
category: "Artificial intelligence"
featured: true
status: "completed"
technologies:
  - TBD
logo: ../../assets/images/alianca-consulting-logo.svg
spread: ../../assets/projects/alianca-ai/spread.png
order: 3
---

<!-- Rewrite each section following `docs/CONTENT_GUIDE.md`. -->

## Overview

The Aliança Consulting Market Intelligence Bulletin is an automated Python pipeline that weekly collects industry news from configurable sources, curates and summarizes relevant items using AI, generates formatted bilingual Word reports (.docx in Portuguese and English), and delivers them via email. Non-technical stakeholders manage all monitored sources and topics through a Sanity Studio dashboard—with zero need to touch code or GitHub.

## Problem

Producing recurring market intelligence bulletins manually is slow, repetitive, and prone to inconsistency. Analysts spend hours scanning portals, filtering out noise, translating summaries, and formatting documents. At the same time, giving clients a hardcoded script creates an ongoing maintenance bottleneck every time they want to add, pause, or update a news source or topic.

## Solution

I engineered a scheduled, fault-tolerant automation pipeline coupled with a self-service CMS interface:

Self-Service Configuration: Clients add, edit, or pause news sources (reportSource) and topics (reportTopic) inside a hosted Sanity Studio (alianca-boletim.sanity.studio). Only published documents are consumed by the pipeline.

Multi-Source Collection: Gathers articles from the past 7 days across direct RSS feeds, portal-targeted Google News queries, and Google Alerts feeds.

AI Curation & Translation: Uses Groq (openai/gpt-oss-120b by default) to filter relevant items, group them by topic, draft the structured report in Portuguese, and translate the output into English.

Bilingual Report Generation: Produces one formatted .docx file per topic in both languages from a reusable Word template.

Automated Delivery & Safety: Sends reports via SMTP or Resend, and halts execution immediately on critical failures (unavailable config, zero collected articles, AI or DOCX failure) rather than emailing broken reports.

## Architecture

The project is organized into a modular Python 3.12 pipeline orchestrated weekly via GitHub Actions:

Entrypoint & Pipeline (src/): Cleanly separated stages—config_loader.py (YAML or Sanity backend), collect.py, analyze.py, render_docx.py, and send_email.py—coordinated by main.py.

Configuration Backend: Switchable via SOURCE_CONFIG_BACKEND (yaml for local dev/testing, sanity for production), with explicit opt-in fallback (SOURCE_CONFIG_FALLBACK_TO_YAML=0 in production).

CMS Layer (aliancaconsulting-studio/): Sanity Studio configured on the Free tier with strict operational rules (read-only SANITY_API_TOKEN, no confidential client data or personal Google Alerts URLs stored in the public dataset).

Automation (.github/workflows/weekly_report.yml): Scheduled and manually dispatchable (workflow_dispatch) execution backed by GitHub Secrets, plus a DRY_RUN=1 flag for safe local testing.

## Implementation

Key engineering challenges included designing graceful degradation versus strict failure boundaries: if a single RSS feed times out or returns an HTTP error, collection logs the issue and continues with remaining sources; if Sanity is unreachable or analysis fails, the entire pipeline aborts to protect report integrity. I also built automated pytest tests that mock Sanity responses (requiring no live network or credentials) alongside dedicated diagnostic CLI scripts (diagnosticar_sanity.py, diagnosticar_documentos.py, diagnosticar_rascunhos.py, diagnostico_feed.py, and descobrir_feeds.py) to inspect feeds, schemas, and published documents cleanly.

## Results

The pipeline eliminated the manual weekly curation and formatting workflow while handing full source/topic autonomy to the client through Sanity Studio. I gained practical experience combining LLM APIs with deterministic Python pipelines, managing CI/CD secrets in GitHub Actions, designing around cloud free-tier security constraints, and building observable, testable automation systems.
