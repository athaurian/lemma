---
id: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Pengenalan Sistem Persamaan Linear (Materi Ajar 1_1, Jan 2023)"
paper_slug: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3"
question_number: 2
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/01_Materi Ajar 1_1 Pengenalan SPL Jan 2023 (3).pptx (slide 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Pengenalan SPL deck."
---

## Problem

Diberikan sistem persamaan linear
$$\begin{aligned} x_1 + x_2 + x_3 &= 10 \\ x_1 + x_3 &= 5 \\ 2x_1 + x_2 + 3x_3 &= 15 \end{aligned}$$

Periksa apakah $(5, 0, 0)$, $(5, 5, 5)$, dan $(5, 5, 0)$ merupakan penyelesaian sistem tersebut.

## Hint

Substitute each triple into all three equations. A triple is a solution only when it satisfies every equation at once.

## Solution

Substitute each candidate into the three equations.

- $(5, 0, 0)$: the first equation gives $5 + 0 + 0 = 5 \neq 10$, and the third gives $10 + 0 + 0 = 10 \neq 15$. Not a solution.
- $(5, 5, 5)$: the first equation gives $5 + 5 + 5 = 15 \neq 10$. Not a solution.
- $(5, 5, 0)$: the first equation gives $5 + 5 + 0 = 10$, the second gives $5 + 0 = 5$, and the third gives $10 + 5 + 0 = 15$. All three hold, so it is a solution.

The system in fact has this solution uniquely. Subtracting the second equation from the first gives $x_2 = 5$. From the second equation $x_3 = 5 - x_1$, and substituting both into the third gives
$$2x_1 + 5 + 3(5 - x_1) = 15,$$
that is $20 - x_1 = 15$, so $x_1 = 5$ and then $x_3 = 0$. Hence $(5, 5, 0)$ is the only solution.
