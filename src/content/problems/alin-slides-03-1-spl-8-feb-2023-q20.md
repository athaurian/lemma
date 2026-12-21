---
id: "alin-slides-03-1-spl-8-feb-2023-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 20
question_label: "Matriks bentuk EBT dan penyelesaian SPL (3-4)"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 75)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

Matriks bentuk EBT dan penyelesaian SPL. Tentukan penyelesaian SPL untuk setiap matriks augmented berikut.

3.
$$\left[\begin{array}{cccc|c} 1 & 0 & 0 & 8 & 2 \\ 0 & 0 & 1 & 3 & 0 \\ 0 & 0 & 0 & 1 & 4 \end{array}\right]$$

4.
$$\left[\begin{array}{cccc|c} 1 & 0 & 0 & 8 & 0 \\ 0 & 0 & 1 & 3 & 0 \\ 0 & 0 & 0 & 0 & 1 \end{array}\right]$$

## Hint

Read pivots column by column. In number 3 solve from the bottom row upward. In number 4 look carefully at the last row.

## Solution

**3.** The pivots are in columns $1, 3, 4$. The third row gives
$$x_4 = 4.$$
The second row gives $x_3 + 3x_4 = 0$, so $x_3 = -12$. The first row gives $x_1 + 8x_4 = 2$, so $x_1 = 2 - 32 = -30$. Column $2$ has no pivot, so $x_2$ is free:
$$(x_1, x_2, x_3, x_4) = (-30, t, -12, 4), \qquad t \in \mathbb{R}.$$

**4.** The last row reads $0 = 1$, which is impossible. The SPL is inconsistent and has no solution, regardless of the values of $x_1, \dots, x_4$.
