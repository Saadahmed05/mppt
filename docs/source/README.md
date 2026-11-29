# Source documents — drop the PDFs here

Put every document the deck must be built from in this folder:

- The main answers PDF from the developer (all 10 questions)
- Any financial sheets, tender documents, RTC data, fleet / ridership numbers, state policies
- Supported: `.pdf` (preferred), `.docx`, `.xlsx`, `.csv`, `.md`, images of tables

Naming tip: prefix with a number so citations stay short, e.g.

```
01-answers-v1.pdf
02-financials.xlsx
03-apsrtc-fleet-data.pdf
```

Claude reads everything here via the `ingest-source-docs` skill and writes:

- `docs/extracted/facts.md` — every fact, figure and claim with `[file p.N]` citations
- `docs/extracted/gaps.md` — what the documents did not answer
