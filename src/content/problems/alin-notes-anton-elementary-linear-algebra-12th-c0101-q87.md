---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 0
question_label: "TF(a)"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 112)"
rubric_files: []
has_diagram: false
---

## Problem

(a) If $T_A$ and $T_B$ are matrix operators on $R^n$, then $T_A(T_B(\mathbf{x})) = T_B(T_A(\mathbf{x}))$ for every vector $\mathbf{x}$ in $R^n$.

## Hint

Matrix multiplication is not commutative in general.

## Solution

False. $T_A(T_B(\mathbf{x})) = AB\mathbf{x}$ while $T_B(T_A(\mathbf{x})) = BA\mathbf{x}$, and $AB \neq BA$ in general. For example, with
$$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix},\qquad B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix},$$
we have $AB = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ but $BA = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$.
