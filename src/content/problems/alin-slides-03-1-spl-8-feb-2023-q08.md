---
id: "alin-slides-03-1-spl-8-feb-2023-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 8
question_label: "Cara 2: Metode geometris"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

Cara 2: Metode geometris.

Tentukan penyelesaian dan jenis perpotongan grafik untuk setiap SPL berikut.

a.
$$\begin{aligned} 2x + y &= 4 \\ \tfrac{1}{2}x - y &= -1\tfrac{1}{2} \end{aligned}$$

b.
$$\begin{aligned} 2x + 3y &= 5 \\ x + 1\tfrac{1}{2}y &= 2\tfrac{1}{2} \end{aligned}$$

c.
$$\begin{aligned} -x + y &= 4 \\ x - y &= 2 \end{aligned}$$

## Hint

Draw each line from its intercepts. Two lines can meet once, coincide, or be parallel.

## Solution

**a.** $2x + y = 4$ passes through $(0, 4)$ and $(2, 0)$. The line $\tfrac{1}{2}x - y = -1\tfrac{1}{2}$ passes through $(-3, 0)$ and $(0, \tfrac{3}{2})$. Solving the pair gives
$$y = 4 - 2x, \qquad \tfrac{1}{2}x - (4 - 2x) = -\tfrac{3}{2} \implies \tfrac{5}{2}x = \tfrac{5}{2} \implies x = 1, \quad y = 2.$$
The lines meet at exactly one point, $(1, 2)$.

**b.** Multiply the second equation by $2$:
$$2x + 3y = 5.$$
It is identical to the first equation, so both equations describe the same line. The lines coincide (berimpit) and the solution set is
$$(x, y) = \left(t, \frac{5 - 2t}{3}\right), \qquad t \in \mathbb{R}.$$

**c.** Rewrite both equations in slope-intercept form:
$$y = x + 4, \qquad y = x - 2.$$
The slopes are equal and the intercepts differ, so the lines are parallel (sejajar) and never meet. The system has no solution.
