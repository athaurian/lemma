---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q12"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 12
question_label: "Slide 28"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise with the answers left blank. The deck prints no academic year, term, or point weights."
---

## Problem

Berapa derajatnya?

1. $P_n = (1.11)P_{n-1}$
2. $F_n = F_{n-1} + F_{n-2}$
3. $a_n = a_{n-5}$

## Hint

The degree of a linear homogeneous recurrence is the largest $k$ such that $a_{n-k}$ appears with a nonzero coefficient.

## Solution

1. $P_n - 1.11P_{n-1} = 0$: the farthest term is $P_{n-1}$, so the degree is $\boxed{1}$.
2. $F_n - F_{n-1} - F_{n-2} = 0$: the degree is $\boxed{2}$.
3. $a_n - a_{n-5} = 0$: the degree is $\boxed{5}$, since the coefficient of $a_{n-5}$ is $-1 \neq 0$.