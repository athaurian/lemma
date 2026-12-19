---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q13"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 13
question_label: "Slide 31"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q13.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 31)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise with the answers left blank. The deck prints no academic year, term, or point weights."
---

## Problem

Apa persamaan karakteristik untuk relasi rekurensi berikut?

1. RR fibonacci: $a_n = a_{n-1} + a_{n-2}$
2. $a_n = 6a_{n-1} - 11a_{n-2} + 6a_{n-3}$
3. $a_n = -3a_{n-1} - 3a_{n-2} - a_{n-3} + 2a_{n-4}$

## Hint

For $a_n = c_1a_{n-1} + \cdots + c_ka_{n-k}$ the characteristic equation is $r^k - c_1r^{k-1} - \cdots - c_k = 0$.

## Solution

1. $r^2 - r - 1 = 0$.
2. $r^3 - 6r^2 + 11r - 6 = 0$.
3. $r^4 + 3r^3 + 3r^2 + r - 2 = 0$.