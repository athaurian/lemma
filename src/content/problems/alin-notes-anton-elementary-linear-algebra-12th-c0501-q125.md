---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q125.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, apply the power method with maximum entry scaling to the matrix $A$, starting with $x_0$ and stopping at $x_4$. Compare the resulting approximations to the exact values of the dominant eigenvalue and the corresponding scaled eigenvector.

$$A = \begin{bmatrix} 3 & 2 & 2 \\ 2 & 2 & 0 \\ 2 & 0 & 4 \end{bmatrix}, \quad x_0 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$$

## Hint

Scale each $Ax_{k-1}$ by its largest absolute entry and use the Rayleigh quotient for the eigenvalue.

## Solution

| $k$ | $x_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(1, 4/7, 6/7)$ | $5.97030$ |
| 2 | $(1, 22/41, 38/41)$ | $5.99252$ |
| 3 | $(1, 14/27, 26/27)$ | $5.99813$ |
| 4 | $(1, 82/161, 158/161)$ | $5.99953$ |

The exact eigenvalues are $6, 3, 0$, so the dominant eigenvalue is $6$ with eigenvector $(1, 1/2, 1)$. The iterate $x_4 \approx (1, 0.5093, 0.9814)$ is close to the scaled eigenvector $(1, 0.5, 1)$.
