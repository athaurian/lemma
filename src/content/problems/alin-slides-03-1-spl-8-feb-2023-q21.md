---
id: "alin-slides-03-1-spl-8-feb-2023-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 21
question_label: "Spl homogen: tak hingga banyak solusi"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 83)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
  - "The same example is repeated on slide 87 with the equations written out as x + y - 3z = 0, 2x + y - 4z = 0, 4x + 2y - 8z = 0."
---

## Problem

Spl homogen: tak hingga banyak solusi. Diberikan SPL homogen dengan matriks augmented
$$\left[\begin{array}{ccc|c} 1 & 1 & -3 & 0 \\ 2 & 1 & -4 & 0 \\ 4 & 2 & -8 & 0 \end{array}\right]$$

Tentukan penyelesaiannya.

## Hint

A homogeneous system is always consistent because the zero vector solves it. Reduce the matrix to decide whether there are nontrivial solutions.

## Solution

The SPL is
$$\begin{aligned} x_1 + x_2 - 3x_3 &= 0 \\ 2x_1 + x_2 - 4x_3 &= 0 \\ 4x_1 + 2x_2 - 8x_3 &= 0 \end{aligned}$$

Reduce the augmented matrix. $R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 - 2R_2$ give
$$\left[\begin{array}{ccc|c} 1 & 1 & -3 & 0 \\ 0 & -1 & 2 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right].$$

Then $R_2 \leftarrow -R_2$ and $R_1 \leftarrow R_1 - R_2$:
$$\left[\begin{array}{ccc|c} 1 & 0 & -1 & 0 \\ 0 & 1 & -2 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right].$$

So $x_1 = x_3$ and $x_2 = 2x_3$, with $x_3$ free:
$$(x_1, x_2, x_3) = (t, 2t, t), \qquad t \in \mathbb{R}.$$

The system has a free parameter, so it has nontrivial solutions in addition to the trivial one $(0, 0, 0)$.
