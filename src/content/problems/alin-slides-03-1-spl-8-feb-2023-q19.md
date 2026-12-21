---
id: "alin-slides-03-1-spl-8-feb-2023-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 19
question_label: "Matriks bentuk EBT dan penyelesaian SPL (1-2)"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 74)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

Matriks bentuk EBT dan penyelesaian SPL. Tentukan penyelesaian SPL untuk setiap matriks augmented berikut.

1.
$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 8 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

2.
$$\left[\begin{array}{cc|c} 1 & 0 & 5 \\ 0 & 1 & 7 \\ 0 & 0 & 0 \end{array}\right]$$

## Hint

In reduced row echelon form each pivot column isolates one variable. A column without a pivot gives a free variable.

## Solution

**1.** The pivots are in columns $1, 2, 3$, so
$$x_1 = 8, \qquad x_2 = 3, \qquad x_3 = 2.$$
There is no free variable and the solution is unique.

**2.** The pivots are in columns $1, 2$, so
$$x_1 = 5, \qquad x_2 = 7.$$
The third row is $0 = 0$, so it adds no restriction. The solution is unique as well: $x_1 = 5$, $x_2 = 7$.
