---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q17"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 17
question_label: "Latihan (1)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q17.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 41)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise with the answer left blank, first of two questions on slide 41. The deck prints no academic year, term, or point weights."
---

## Problem

Temukan relasi rekurensi untuk banyaknya cara menaiki tangga jika kita dapat melewati 1, 2, atau 3 anak tangga dalam satu langkah?

## Hint

Look at the last step: it covers 1, 2, or 3 stairs.

## Solution

Let $a_n$ be the number of ways to climb $n$ stairs. The last step covers 1, 2, or 3 stairs, and each choice reduces the remaining climb to $n-1$, $n-2$, or $n-3$ stairs, so
$$a_n = a_{n-1} + a_{n-2} + a_{n-3}, \qquad n \ge 3,$$
with $a_0 = 1$ (the empty climb), $a_1 = 1$ and $a_2 = 2$. The sequence starts $1, 1, 2, 4, 7, 13, \dots$