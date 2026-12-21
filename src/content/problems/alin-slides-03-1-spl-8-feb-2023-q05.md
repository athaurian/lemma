---
id: "alin-slides-03-1-spl-8-feb-2023-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 5
question_label: "Soal 1"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide exercise from the 03_1 SPL deck."
---

## Problem

Selesaian SPL berikut.

Soal 1.
$$\begin{aligned} -2x + y &= 3 \\ x + 2y &= 11 \\ 3x + y &= 8 \end{aligned}$$

## Hint

Three equations in two unknowns are over-determined. Pick two equations, solve them, then check the pair in the third equation.

## Solution

Label the equations
$$\begin{aligned} -2x + y &= 3 && (1) \\ x + 2y &= 11 && (2) \\ 3x + y &= 8 && (3) \end{aligned}$$

From (3), $y = 8 - 3x$. Substitute into (2):
$$x + 2(8 - 3x) = 11 \implies x + 16 - 6x = 11 \implies -5x = -5 \implies x = 1.$$
Then $y = 8 - 3 \cdot 1 = 5$.

Check in (1): $-2 \cdot 1 + 5 = 3$, true. Check in (2): $1 + 10 = 11$, true.

The solution is $x = 1$ and $y = 5$, which satisfies all three equations.
