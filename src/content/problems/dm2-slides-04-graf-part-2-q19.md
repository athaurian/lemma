---
id: "dm2-slides-04-graf-part-2-q19"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 19
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q19.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 43)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints that neither an Euler path nor an Euler circuit exists, so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Identifikasi semua lintasan Euler dan sirkuit Euler yang dimulai dari vertex $a$ jika ada!

![Multigraf dengan lima verteks $a$ sampai $e$](/diagrams/dm2-slides-04-graf-part-2-q19-fig1.svg)

## Hint

Count the odd-degree vertices.

## Solution

The degrees are $\deg(a) = \deg(b) = \deg(c) = \deg(d) = 3$ and $\deg(e) = 4$. There are four odd-degree vertices, so by the Euler theorem the graph has neither an Euler path nor an Euler circuit:

- **Lintasan Euler dari $a$: tidak ada.**
- **Sirkuit Euler dari $a$: tidak ada.**
