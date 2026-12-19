---
id: "dm2-slides-04-graf-part-2-q12"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 12
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q12.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 31)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints the answers b, c, e and (a,b), (c,e), so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tuliskan semua cut vertex dari graf di atas. Tuliskan semua cut edge dari graf di atas.

![Graf tak berarah dengan delapan verteks $a$ sampai $h$](/diagrams/dm2-slides-04-graf-part-2-q12-fig1.svg)

## Hint

A vertex is a cut vertex when removing it disconnects the graph. An edge is a cut edge when removing it disconnects the graph.

## Solution

- **Cut vertex:** $b$, $c$, dan $e$.
  - Removing $b$ isolates $a$.
  - Removing $c$ separates $\{a, b, d\}$ from $\{e, f, g, h\}$.
  - Removing $e$ separates $\{a, b, c, d\}$ from $\{f, g, h\}$.
  - No other vertex disconnects the graph: $d$ lies on the cycle $b-c-d-b$, and $f$, $g$, $h$ lie on the cycle $f-g-h-e-f$.
- **Cut edge:** $(a, b)$ dan $(c, e)$.
  - $(a,b)$ is the only edge at $a$, so removing it isolates $a$.
  - $(c,e)$ is the only edge between $\{a, b, c, d\}$ and $\{e, f, g, h\}$, so removing it disconnects the graph.
  - Every other edge lies on a cycle: $(b,d)$ and $(c,d)$ on $b-c-d-b$, $(b,c)$ on the same triangle, $(f,g)$, $(g,h)$, $(h,e)$, $(e,f)$ on $f-g-h-e-f$, and $(g,e)$ on $g-h-e-g$.
