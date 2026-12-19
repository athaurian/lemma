---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q18"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 18
question_label: "Latihan (2)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 41)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise with the answer left blank, second of two questions on slide 41. The deck prints no academic year, term, or point weights."
---

## Problem

Bagaimana bentuk umum solusi relasi rekurensi linier homogen yang mempunyai akar-akar karakteristik berikut? $1, 1, 1, 1, -2, -2, -2, 3, 3, -4$

## Hint

Group equal roots and give each root of multiplicity $m$ a factor $(c_0 + c_1n + \cdots + c_{m-1}n^{m-1})r^n$.

## Solution

The multiplicities are:

- $m(1) = 4$
- $m(-2) = 3$
- $m(3) = 2$
- $m(-4) = 1$

The degree is $4+3+2+1 = 10$.

$$x_n = (\alpha_{1,0} + \alpha_{1,1}n + \alpha_{1,2}n^2 + \alpha_{1,3}n^3)1^n + (\alpha_{2,0} + \alpha_{2,1}n + \alpha_{2,2}n^2)(-2)^n + (\alpha_{3,0} + \alpha_{3,1}n)3^n + \alpha_{4,0}(-4)^n.$$