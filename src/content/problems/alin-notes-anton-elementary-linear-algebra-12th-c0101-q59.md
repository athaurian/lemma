---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 110)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, determine whether the operators $T_1$ and $T_2$ commute; that is, whether $T_1 \circ T_2 = T_2 \circ T_1$.

(a) $T_1 : R^2 \to R^2$ is the orthogonal projection onto the $x$-axis, and $T_2 : R^2 \to R^2$ is the orthogonal projection onto the $y$-axis.
(b) $T_1 : R^2 \to R^2$ is the rotation about the origin through an angle of $\pi/4$, and $T_2 : R^2 \to R^2$ is the reflection about the $y$-axis.

## Hint

Compare the standard matrix products in the two orders.

## Solution

(a) $[T_1] = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $[T_2] = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$. Both products are the zero matrix:
$$[T_1][T_2] = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = [T_2][T_1].$$
They commute (both compositions are the zero operator).

(b) $[T_1] = \frac{\sqrt{2}}{2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$ and $[T_2] = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$. Then
$$[T_1][T_2] = \frac{\sqrt{2}}{2}\begin{bmatrix} -1 & -1 \\ -1 & 1 \end{bmatrix},\qquad [T_2][T_1] = \frac{\sqrt{2}}{2}\begin{bmatrix} -1 & 1 \\ 1 & 1 \end{bmatrix},$$
so the products differ. They do not commute.
