# Grounded AI Portfolio

**Five AI projects that show their sources, including a Cognition Next'26 Hackathon Runner Up.** A portfolio by Roopika Venkata Bhaskara Sphoorthi, third-year B.Tech Information Technology student at K. J. Somaiya Institute of Technology, Mumbai.

**Live site:** https://sphoorthi77.github.io/grounded-ai-portfolio/

## The projects

| # | Project | What it does | Stack | Repo |
|---|---------|--------------|-------|------|
| ★ | **Smart Knowledge Base for Agents: Financial** | **Runner Up, Cognition Next'26 Hackathon** (CogNext, held at VJTI during Technozova). Document-grounded retrieval for agents: answers financial questions from supplied PDFs with document and page citations, and declines when the documents don't support an answer. | Python, embeddings, vector database, knowledge graph, LLM | [Smart-Knowledge-Base-for-Agents-Financial](https://github.com/sphoorthi77/Smart-Knowledge-Base-for-Agents-Financial) |
| 1 | **KJSIT Campus FAQ Agent** | Answers student questions only from 8 approved college PDFs, cites document and page, and replies "I don't know." when the documents don't cover it. | Python, FastAPI, PyMuPDF, BM25, Groq API | [CampusFAQ](https://github.com/sphoorthi77/CampusFAQ) |
| 2 | **Bukhara Review Summariser** | Groups restaurant reviews into themes, scores sentiment and rating spread, and drafts replies that a human approves before use. | Python, FastAPI, Pandas, Groq API | [Review_summariser](https://github.com/sphoorthi77/Review_summariser) |
| 3 | **Research Brief Generator** | Builds a structured research brief from gathered sources, with evidence-supported outputs. | Python, Generative AI, document retrieval | [Research_Brief](https://github.com/sphoorthi77/Research_Brief) |
| 4 | **SmartFlow Workflow Agent** | Reads a spreadsheet, applies business rules, flags exceptions and writes a status note. | Python, Pandas, Excel automation | [Smartflow-Workflow-Agent](https://github.com/sphoorthi77/Smartflow-Workflow-Agent) |

## How every project is documented

- **Short write-up:** the problem, the approach, what failed, and how it was measured.
- **Evidence of checking:** a small test set with right and wrong answers recorded.
- **Responsible use:** no personal data in prompts, sources cited, and human approval before anything is published.
- **Clear communication:** a short screen recording explaining the project in plain English.

## What's on the site

- An intro banner and a 2x2 grid of project cards with illustrated previews, filters, a details pop-up for each project, and a light/dark theme.
- An illustrated walkthrough of the Campus FAQ agent's evidence gate (a design walkthrough, not a live model call).
- No frameworks and no build step: just `index.html`, `style.css`, `script.js` and `art.js`.

## Run it locally

```bash
git clone https://github.com/sphoorthi77/grounded-ai-portfolio.git
cd grounded-ai-portfolio
python -m http.server 8000
```

Then open http://localhost:8000. You can also double-click `index.html`.

## Files

```
├── index.html   Page structure
├── style.css    Design, themes, animations
├── script.js    Project data and interactivity
├── art.js       Card illustrations (swap for real screenshots any time)
└── README.md    This file
```

---

*Built with plain HTML, CSS and JavaScript.*
