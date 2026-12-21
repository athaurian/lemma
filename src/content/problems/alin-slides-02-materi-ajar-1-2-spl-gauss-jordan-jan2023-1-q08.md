---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 8
question_label: "SPL dengan tak hingga banyak penyelesaian"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Matriks augmented spl dalam bentuk ebt:
$$\begin{bmatrix} 1 & 0 & 0 & 8 & 2 \\ 0 & 1 & 0 & 3 & 0 \\ 0 & 0 & 1 & 2 & 4 \end{bmatrix}.$$
Latihan: sajikan dalam bentuk spl biasa, lalu tentukan penyelesaian umum dan satu penyelesaian khusus.

## Hint

Columns without a leading 1 belong to free parameters. Solve each row for its leading unknown in terms of the free one.

## Solution

The rows give
$$\begin{aligned} x_1 + 8x_4 &= 2 \\ x_2 + 3x_4 &= 0 \\ x_3 + 2x_4 &= 4 \end{aligned}$$
so the leading unknowns are
$$x_1 = 2 - 8x_4, \qquad x_2 = -3x_4, \qquad x_3 = 4 - 2x_4.$$
With the free parameter $x_4 = t$ the general solution is
$$(x_1, x_2, x_3, x_4) = (2 - 8t,\ -3t,\ 4 - 2t,\ t), \qquad t \in \mathbb{R}.$$
$x_1, x_2, x_3$ are the main parameters and $x_4$ is the free parameter, so the system has infinitely many solutions. For instance, taking $t = 2$ gives the particular solution
$$(x_1, x_2, x_3, x_4) = (-14, -6, 0, 2).$$
