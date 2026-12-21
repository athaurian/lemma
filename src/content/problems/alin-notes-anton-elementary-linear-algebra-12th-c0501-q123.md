---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q123.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, apply the power method with Euclidean scaling to the matrix $A$, starting with $x_0$ and stopping at $x_4$. Compare the resulting approximations to the exact values of the dominant eigenvalue and the corresponding unit eigenvector.

$$A = \begin{bmatrix} 7 & -2 & 0 \\ -2 & 6 & -2 \\ 0 & -2 & 5 \end{bmatrix}, \quad x_0 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$$

## Hint

Iterate $x_k = \frac{Ax_{k-1}}{\|Ax_{k-1}\|}$ and approximate the eigenvalue by $Ax_k \cdot x_k$.

## Solution

| $k$ | $x_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(0.961524, -0.274721, 0)$ | $7.98113$ |
| 2 | $(0.895736, -0.439417, 0.0676027)$ | $8.49100$ |
| 3 | $(0.834378, -0.532582, 0.142022)$ | $8.75607$ |
| 4 | $(0.785224, -0.585386, 0.201857)$ | $8.88713$ |

The exact eigenvalues are $9, 6, 3$, so the dominant eigenvalue is $9$ with unit eigenvector $\frac{1}{3}(2, -2, 1)$. The fourth iterate is still approaching it, since the ratio $6/9$ is not small.
