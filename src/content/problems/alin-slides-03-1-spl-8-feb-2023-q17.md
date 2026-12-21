---
id: "alin-slides-03-1-spl-8-feb-2023-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 17
question_label: "SPL hingga banyak penyelesaian (slide 72)"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 72)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

SPL hingga banyak penyelesaian. Diberikan SPL
$$\begin{aligned} x_1 + 8x_4 &= 2 \\ x_2 + 3x_4 &= 0 \\ x_3 + 2x_4 &= 4 \end{aligned}$$

Tentukan penyelesaiannya, lalu sebutkan parameter utama dan parameter bebas.

## Hint

Each equation already isolates one variable. Treat $x_4$ as the parameter and express the others through it.

## Solution

Each equation contains a different leading variable:
$$\begin{aligned} x_1 &= 2 - 8x_4 \\ x_2 &= -3x_4 \\ x_3 &= 4 - 2x_4 \end{aligned}$$

The augmented matrix is already in reduced row echelon form:
$$\left[\begin{array}{cccc|c} 1 & 0 & 0 & 8 & 2 \\ 0 & 1 & 0 & 3 & 0 \\ 0 & 0 & 1 & 2 & 4 \end{array}\right].$$

So the solution set is
$$(x_1, x_2, x_3, x_4) = (2 - 8t, -3t, 4 - 2t, t), \qquad t \in \mathbb{R}.$$

Columns $1, 2, 3$ have pivots, so $x_1, x_2, x_3$ are the parameter utama. Column $4$ has no pivot, so $x_4$ is the parameter bebas.
