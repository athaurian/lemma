---
id: "alin-slides-03-1-spl-8-feb-2023-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 13
question_label: "Selesaikan dengan eliminasi dan substitusi balik"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 47)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide exercise from the 03_1 SPL deck."
---

## Problem

Selesaikan SPL berikut dengan metode eliminasi dan substitusi balik.

Amati operasi apa saja yang diterapkan untuk memperoleh solusi.
$$\begin{aligned} x_1 + 2x_2 + x_3 &= 6 \\ -x_2 + x_3 &= 1 \\ 4x_1 + 2x_2 + x_3 &= 4 \end{aligned}$$

## Hint

Use the second equation to express $x_3$ in terms of $x_2$, then substitute into the first and third equations.

## Solution

Label the equations
$$\begin{aligned} x_1 + 2x_2 + x_3 &= 6 && (1) \\ -x_2 + x_3 &= 1 && (2) \\ 4x_1 + 2x_2 + x_3 &= 4 && (3) \end{aligned}$$

From (2), $x_3 = 1 + x_2$. Substitute into (1):
$$x_1 + 2x_2 + (1 + x_2) = 6 \implies x_1 + 3x_2 = 5 \implies x_1 = 5 - 3x_2.$$

Substitute $x_3 = 1 + x_2$ and $x_1 = 5 - 3x_2$ into (3):
$$4(5 - 3x_2) + 2x_2 + (1 + x_2) = 4 \implies 21 - 9x_2 = 4 \implies x_2 = \frac{17}{9}.$$

Back-substitute:
$$x_1 = 5 - 3 \cdot \frac{17}{9} = \frac{45 - 51}{9} = -\frac{2}{3}, \qquad x_3 = 1 + \frac{17}{9} = \frac{26}{9}.$$

Check in (1): $-\frac{2}{3} + \frac{34}{9} + \frac{26}{9} = -\frac{6}{9} + \frac{60}{9} = 6$, true. The solution is $x_1 = -\frac{2}{3}$, $x_2 = \frac{17}{9}$, $x_3 = \frac{26}{9}$.

The operations used are the elementary ones: multiplying an equation by a nonzero constant and adding a scalar times one equation to another. Swapping equations was not needed here.
