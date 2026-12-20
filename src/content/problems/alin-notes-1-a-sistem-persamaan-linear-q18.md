---
id: "alin-notes-1-a-sistem-persamaan-linear-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 18
question_label: "SPL hingga banyak penyelesaian"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q18.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 72)"
rubric_files: []
has_diagram: false
---

## Problem

SPL hingga banyak penyelesaian

Diberikan spl:

$$\begin{aligned} x_1 + 8x_4 &= 2 \\ x_2 + 3x_4 &= 0 \\ x_3 + 2x_4 &= 4 \end{aligned}$$

## Hint

The system is already solved for $x_1$, $x_2$, $x_3$ in terms of $x_4$. Treat $x_4$ as the free parameter.

## Solution

The augmented matrix is

$$\left(\begin{array}{cccc|c} 1 & 0 & 0 & 8 & 2 \\ 0 & 1 & 0 & 3 & 0 \\ 0 & 0 & 1 & 2 & 4 \end{array}\right),$$

which is already in reduced row echelon form. The leading variables are $x_1, x_2, x_3$ and $x_4$ is free:

$$x_1 = 2 - 8x_4, \qquad x_2 = -3x_4, \qquad x_3 = 4 - 2x_4.$$

With $x_4 = t$ the solution set is

$$\{(2 - 8t, \ -3t, \ 4 - 2t, \ t) \mid t \in \mathbb{R}\}.$$
