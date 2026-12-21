---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q208"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 208
question_label: "T1"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q208.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

Recall from Theorem 1.3.1 that a product $A\mathbf{x}$ can be expressed as a linear combination of the column vectors of the matrix $A$ in which the coefficients are the entries of $\mathbf{x}$. Use matrix multiplication to compute
$$\mathbf{v} = 6(8, -2, 1, -4) + 17(-3, 9, 11, 6) - 9(13, -1, 2, 4).$$

## Hint

Write the combination as $A\mathbf{x}$ with the three vectors as the columns of $A$ and $\mathbf{x} = (6, 17, -9)$.

## Solution

$$A = \begin{bmatrix} 8 & -3 & 13 \\ -2 & 9 & -1 \\ 1 & 11 & 2 \\ -4 & 6 & 4 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 6 \\ 17 \\ -9 \end{bmatrix},$$
so
$$\mathbf{v} = A\mathbf{x} = (48 - 51 - 117,\ -12 + 153 + 9,\ 6 + 187 - 18,\ -24 + 102 - 36) = (-120, 150, 175, 42).$$
