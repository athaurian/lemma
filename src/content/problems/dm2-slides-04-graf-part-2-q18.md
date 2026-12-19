---
id: "dm2-slides-04-graf-part-2-q18"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 18
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q18.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 42)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide lists four Euler paths and states that all of them are Euler circuits, so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Identifikasi semua lintasan Euler dan sirkuit Euler yang dimulai dari vertex $a$ jika ada!

![Multigraf dengan lima verteks $a$ sampai $e$](/diagrams/dm2-slides-04-graf-part-2-q18-fig1.svg)

## Hint

Every vertex has even degree, so an Euler circuit exists and every Euler path starting at $a$ returns to $a$.

## Solution

Every vertex has even degree ($a$, $b$, $c$, $d$ have degree 2 and $e$ has degree 4), so an Euler circuit exists. All Euler paths from $a$ are circuits, and there are exactly four of them:

- $L_1 = \langle a, b, e, c, d, e, a \rangle$
- $L_2 = \langle a, b, e, d, c, e, a \rangle$
- $L_3 = \langle a, e, c, d, e, b, a \rangle$
- $L_4 = \langle a, e, d, c, e, b, a \rangle$

These are the four sequences printed on the slide, and each one is also a **sirkuit Euler**.
