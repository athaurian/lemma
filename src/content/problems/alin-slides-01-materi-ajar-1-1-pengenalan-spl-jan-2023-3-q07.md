---
id: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Pengenalan Sistem Persamaan Linear (Materi Ajar 1_1, Jan 2023)"
paper_slug: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3"
question_number: 7
question_label: "Contoh 4"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/01_Materi Ajar 1_1 Pengenalan SPL Jan 2023 (3).pptx (slide 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Pengenalan SPL deck."
---

## Problem

Tentukan penyelesaian sistem persamaan linear berikut dengan metode geometris.

c. $x + 4y = 4$ dan $x + y = 2$

d. $x - 2y = 4$ dan $4y - 2x = 4$

## Hint

Draw each line from its intercepts. For two lines, compare the ratio of the $x$ coefficients with the ratio of the $y$ coefficients and with the ratio of the constants.

## Solution

**c.** The line $x + 4y = 4$ has intercepts $(4, 0)$ and $(0, 1)$. The line $x + y = 2$ has intercepts $(2, 0)$ and $(0, 2)$. Subtracting the second equation from the first gives $3y = 2$, so $y = \frac{2}{3}$, and then $x = 2 - \frac{2}{3} = \frac{4}{3}$. The lines meet in exactly one point, so the solution is $\left(\frac{4}{3}, \frac{2}{3}\right)$.

**d.** The line $x - 2y = 4$ has intercepts $(4, 0)$ and $(0, -2)$. The second equation $4y - 2x = 4$ is $-2(x - 2y) = 4$, that is $x - 2y = -2$, with intercepts $(-2, 0)$ and $(0, 1)$. Both lines have slope $\frac{1}{2}$ but different intercepts, so they are parallel and distinct. The system is inconsistent and has no solution.
