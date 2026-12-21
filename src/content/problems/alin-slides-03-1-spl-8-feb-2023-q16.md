---
id: "alin-slides-03-1-spl-8-feb-2023-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 16
question_label: "SPL hingga banyak penyelesaian (slide 71)"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 71)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

SPL hingga banyak penyelesaian. Diberikan SPL
$$\begin{aligned} a + 4b &= 2 \\ 2a + 8b &= 4 \end{aligned}$$

Tentukan penyelesaiannya, lalu sebutkan parameter utama dan parameter bebas.

## Hint

Reduce the augmented matrix. A column without a pivot belongs to a free parameter.

## Solution

The augmented matrix is
$$\left[\begin{array}{cc|c} 1 & 4 & 2 \\ 2 & 8 & 4 \end{array}\right].$$

$R_2 \leftarrow R_2 - 2R_1$:
$$\left[\begin{array}{cc|c} 1 & 4 & 2 \\ 0 & 0 & 0 \end{array}\right].$$

The second row is $0 = 0$, so it carries no information. The first row gives
$$a + 4b = 2 \implies a = 2 - 4b.$$

The solution set is
$$(a, b) = (2 - 4t, t), \qquad t \in \mathbb{R}.$$

Column $1$ has the pivot, so $a$ is the parameter utama (pivot variable). Column $2$ has no pivot, so $b$ is the parameter bebas (free variable). The system is consistent with infinitely many solutions.
