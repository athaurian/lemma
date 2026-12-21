---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q129.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-10, a matrix $A$ with a dominant eigenvalue and a sequence $x_0, Ax_0, \ldots, A^5x_0$ are given. Use Formulas (9) and (10) to approximate the dominant eigenvalue and a corresponding eigenvector.

$$A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}, \quad x_0 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad Ax_0 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \quad A^2x_0 = \begin{bmatrix} 4 \\ 5 \end{bmatrix},$$
$$A^3x_0 = \begin{bmatrix} 14 \\ 13 \end{bmatrix}, \quad A^4x_0 = \begin{bmatrix} 40 \\ 41 \end{bmatrix}, \quad A^5x_0 = \begin{bmatrix} 122 \\ 121 \end{bmatrix}$$

## Hint

Use $x_k = A^kx_0/\|A^kx_0\|$ and the Rayleigh quotient computed from consecutive terms of the sequence.

## Solution

Using $k = 4$: $A^4x_0 = (40, 41)$ and $A^5x_0 = (122, 121)$, so

$$x_5 \approx \frac{(122, 121)}{\sqrt{122^2 + 121^2}} \approx (0.7100, 0.7041),$$

and

$$\lambda \approx \frac{(122, 121) \cdot (40, 41)}{40^2 + 41^2} = \frac{4880 + 4961}{3281} = \frac{9841}{3281} \approx 2.99939.$$

The exact dominant eigenvalue is $3$, with eigenvector $(1, 1)$.
