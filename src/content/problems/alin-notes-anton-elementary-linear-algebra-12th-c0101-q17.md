---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q17.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 102)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17–18, find the standard matrix for the transformation and use it to compute $T(\mathbf{x})$. Check your result by substituting directly in the formula for $T$.

(a) $T(x_1, x_2) = (-x_1 + x_2,\ x_2)$; $\mathbf{x} = (-1, 4)$
(b) $T(x_1, x_2, x_3) = (2x_1 - x_2 + x_3,\ x_2 + x_3,\ 0)$; $\mathbf{x} = (2, 1, -3)$

## Hint

The standard matrix has columns $T(\mathbf{e}_j)$.

## Solution

(a) $A = \begin{bmatrix} -1 & 1 \\ 0 & 1 \end{bmatrix}$, and
$$T(-1,4) = A\begin{bmatrix} -1 \\ 4 \end{bmatrix} = \begin{bmatrix} 5 \\ 4 \end{bmatrix}.$$
Directly, $T(-1,4) = (1 + 4,\ 4) = (5, 4)$, which agrees.

(b) $A = \begin{bmatrix} 2 & -1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$, and
$$T(2,1,-3) = A\begin{bmatrix} 2 \\ 1 \\ -3 \end{bmatrix} = \begin{bmatrix} 0 \\ -2 \\ 0 \end{bmatrix}.$$
Directly, $T(2,1,-3) = (4 - 1 - 3,\ 1 - 3,\ 0) = (0, -2, 0)$, which agrees.
