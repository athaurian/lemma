---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q133.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat Exercise 12 using maximum entry scaling.

## Hint

Scale each $Ax_{k-1}$ by its largest absolute entry instead of its Euclidean norm. The Rayleigh quotient is unchanged by positive scaling, so the eigenvalue estimates are the same as in Exercise 12.

## Solution

(a) $A = \begin{bmatrix} 1 & 3 & 3 \\ 3 & 4 & -1 \\ 3 & -1 & 10 \end{bmatrix}$: the estimated percentage error drops below $0.1\%$ at $k = 6$, giving

$$\lambda \approx 10.907, \qquad x_6 \approx (0.3095, 0.0043, 1).$$

(b) $A = \begin{bmatrix} 1 & 0 & 1 & 1 \\ 0 & 2 & -1 & 1 \\ -1 & 4 & 1 & 1 \\ 1 & 1 & 1 & 8 \end{bmatrix}$: the criterion is met at $k = 5$, giving

$$\lambda \approx 8.4667, \qquad x_5 \approx (0.1574, 0.1275, 0.1797, 1).$$
