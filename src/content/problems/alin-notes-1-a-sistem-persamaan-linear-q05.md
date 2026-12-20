---
id: "alin-notes-1-a-sistem-persamaan-linear-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 5
question_label: "Soal 1"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

Selesaian SPL berikut

Soal 1

$$\begin{aligned} -2x + y &= 3 \\ x + 2y &= 11 \\ 3x + y &= 8 \end{aligned}$$

## Hint

A system with more equations than unknowns is over-determined. Solve a pair of equations first, then check the candidate in the remaining equation.

## Solution

From the first equation, $y = 3 + 2x$. Substitute into the second:

$$x + 2(3 + 2x) = 11 \implies 5x + 6 = 11 \implies x = 1.$$

Then $y = 3 + 2(1) = 5$. Check the third equation: $3(1) + 5 = 8$, which holds.

The solution is $(x, y) = (1, 5)$. The third equation adds no new restriction, since it is the sum of the second equation and the negative of the first.
