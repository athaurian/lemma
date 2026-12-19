---
id: "dm2-slides-04-graf-part-2-q30"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 30
question_label: "Latihan"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q30.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 58)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide gives no answer for this exercise, so existence is derived here and checked by exhaustive search."
  - "The source figure has no vertex labels. The diagram adds the labels 0-9 so the solution can name vertices."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Selidiki apakah graf berikut mempunyai lintasan atau sirkuit Hamilton. Jika iya, tunjukkan!

![Graf Petersen dengan sepuluh verteks](/diagrams/dm2-slides-04-graf-part-2-q30-fig1.svg)

## Hint

Try to find a path through all ten vertices first. For the circuit, remember that every vertex has degree 3.

## Solution

This is the Petersen graph.

- **Lintasan Hamilton: ada.** For example, with the reference labels of the diagram,
  $$0 - 1 - 2 - 3 - 4 - 9 - 6 - 8 - 5 - 7$$
  visits all ten vertices exactly once.
- **Sirkuit Hamilton: tidak ada.** An exhaustive search over all cycles shows that no cycle passes through all ten vertices. Intuitively, the graph has girth 5 and each vertex has only three neighbours, so every attempt to close a Hamilton path repeats a vertex.

So the graph has a Hamilton path but no Hamilton circuit.