---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q19"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 19
question_label: "Slide 44"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 44)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise with the answers left blank. The deck prints no academic year, term, or point weights."
  - "Item 3 reads n3^n in the span dump: the 3 is full size (25 pt) and the final n is the superscript (17 pt), so it is n times 3^n, not n^3 times 3^n."
---

## Problem

Berikut adalah contoh RLNK (Apa $F(n)$ pada RLNK tersebut? Apa RLHK yang terkait?)

1. $a_n = a_{n-1} + 2^n$
2. $a_n = a_{n-1} + a_{n-2} + n^2 + n + 1$
3. $a_n = 3a_{n-1} + n3^n$
4. $a_n = a_{n-1} + a_{n-2} + a_{n-3} + n!$

## Hint

In $a_n = c_1a_{n-1} + \cdots + c_ka_{n-k} + F(n)$, the extra term is $F(n)$ and dropping it gives the related homogeneous recurrence.

## Solution

1. $F(n) = 2^n$, related RLHK: $a_n = a_{n-1}$.
2. $F(n) = n^2 + n + 1$, related RLHK: $a_n = a_{n-1} + a_{n-2}$.
3. $F(n) = n3^n$, related RLHK: $a_n = 3a_{n-1}$.
4. $F(n) = n!$, related RLHK: $a_n = a_{n-1} + a_{n-2} + a_{n-3}$.