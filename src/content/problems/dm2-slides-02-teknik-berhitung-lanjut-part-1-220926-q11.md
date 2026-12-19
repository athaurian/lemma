---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q11"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 11
question_label: "Slide 24"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q11.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example solved twice, by telescoping and by iteration. The deck prints no academic year, term, or point weights."
---

## Problem

Carilah solusi dari relasi rekurensi $a_n = a_{n-1} + 5$ dengan syarat awal $a_0 = 10$.

## Hint

Either telescope the differences $a_n - a_{n-1}$ or iterate the recurrence.

## Solution

Telescoping:
$$(a_1 - a_0) + (a_2 - a_1) + \cdots + (a_n - a_{n-1}) = \underbrace{5 + 5 + \cdots + 5}_{n \text{ terms}}$$
so $a_n - a_0 = 5n$ and $a_n = 5n + a_0 = \boxed{5n + 10}$.

Iteration: $a_n = a_{n-1} + 5 = a_{n-2} + 2\cdot 5 = \cdots = a_0 + 5n = 10 + 5n$.