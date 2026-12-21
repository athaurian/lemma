---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q18.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 102)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17–18, find the standard matrix for the transformation and use it to compute $T(\mathbf{x})$. Check your result by substituting directly in the formula for $T$.

(a) $T(x_1, x_2) = (2x_1 - x_2,\ x_1 + x_2)$; $\mathbf{x} = (-2, 2)$
(b) $T(x_1, x_2, x_3) = (x_1,\ x_2 - x_3,\ x_2)$; $\mathbf{x} = (1, 0, 5)$

## Hint

The standard matrix has columns $T(\mathbf{e}_j)$.

## Solution

(a) $A = \begin{bmatrix} 2 & -1 \\ 1 & 1 \end{bmatrix}$, and
$$T(-2,2) = A\begin{bmatrix} -2 \\ 2 \end{bmatrix} = \begin{bmatrix} -6 \\ 0 \end{bmatrix}.$$
Directly, $T(-2,2) = (-4 - 2,\ -2 + 2) = (-6, 0)$, which agrees.

(b) $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & -1 \\ 0 & 1 & 0 \end{bmatrix}$, and
$$T(1,0,5) = A\begin{bmatrix} 1 \\ 0 \\ 5 \end{bmatrix} = \begin{bmatrix} 1 \\ -5 \\ 0 \end{bmatrix}.$$
Directly, $T(1,0,5) = (1,\ 0 - 5,\ 0) = (1, -5, 0)$, which agrees.
