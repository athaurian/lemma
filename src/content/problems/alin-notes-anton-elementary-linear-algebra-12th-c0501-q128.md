---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q128.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-10, a matrix $A$ with a dominant eigenvalue and a sequence $x_0, Ax_0, \ldots, A^5x_0$ are given. Use Formulas (9) and (10) to approximate the dominant eigenvalue and a corresponding eigenvector.

$$A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}, \quad x_0 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad Ax_0 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \quad A^2x_0 = \begin{bmatrix} 5 \\ 4 \end{bmatrix},$$
$$A^3x_0 = \begin{bmatrix} 13 \\ 14 \end{bmatrix}, \quad A^4x_0 = \begin{bmatrix} 41 \\ 40 \end{bmatrix}, \quad A^5x_0 = \begin{bmatrix} 121 \\ 122 \end{bmatrix}$$

## Hint

Formula (10) gives $x_k = A^kx_0/\|A^kx_0\|$ and Formula (9) gives $\lambda \approx (A^{k+1}x_0 \cdot A^kx_0)/(A^kx_0 \cdot A^kx_0)$.

## Solution

Using $k = 4$: $A^4x_0 = (41, 40)$ and $A^5x_0 = (121, 122)$, so

$$x_5 \approx \frac{(121, 122)}{\sqrt{121^2 + 122^2}} \approx (0.7041, 0.7100),$$

and

$$\lambda \approx \frac{(121, 122) \cdot (41, 40)}{41^2 + 40^2} = \frac{4961 + 4880}{3281} = \frac{9841}{3281} \approx 2.99939.$$

The exact dominant eigenvalue is $3$, with eigenvector $(1, 1)$.
