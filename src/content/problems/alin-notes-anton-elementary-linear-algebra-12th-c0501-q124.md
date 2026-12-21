---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q124.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, apply the power method with maximum entry scaling to the matrix $A$, starting with $x_0$ and stopping at $x_4$. Compare the resulting approximations to the exact values of the dominant eigenvalue and the corresponding scaled eigenvector.

$$A = \begin{bmatrix} 1 & -3 \\ -3 & 5 \end{bmatrix}, \quad x_0 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$$

## Hint

Compute $x_k = \frac{Ax_{k-1}}{\max(Ax_{k-1})}$, where $\max$ is the largest absolute entry, and use the Rayleigh quotient for the eigenvalue.

## Solution

| $k$ | $x_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(-1, 1)$ | $6$ |
| 2 | $(-1/2, 1)$ | $6.6$ |
| 3 | $(-7/13, 1)$ | $6.60550$ |
| 4 | $(-23/43, 1)$ | $6.60555$ |

The exact eigenvalues are $3 \pm \sqrt{13}$, so the dominant one is $3 + \sqrt{13} \approx 6.60555$, with eigenvector $\left( \frac{2 - \sqrt{13}}{3}, 1 \right) \approx (-0.53518, 1)$. The iterate $x_4 = (-23/43, 1) \approx (-0.53488, 1)$ agrees to four decimal places.
