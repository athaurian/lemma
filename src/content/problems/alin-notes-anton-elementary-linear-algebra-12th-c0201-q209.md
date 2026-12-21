---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q209"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 209
question_label: "T2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q209.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

Use the idea in Exercise T1 and matrix multiplication to determine whether the polynomial
$$p = 1 + x + x^2 + x^3$$
is in the span of
$$p_1 = 8 - 2x + x^2 - 4x^3, \quad p_2 = -3 + 9x + 11x^2 + 6x^3, \quad p_3 = 13 - x + 2x^2 + 4x^3.$$

## Hint

Match coefficients of $1, x, x^2, x^3$, forming the augmented matrix with the coefficient vectors of $p_1, p_2, p_3$ and that of $p$.

## Solution

We must decide whether the system
$$\begin{bmatrix} 8 & -3 & 13 \\ -2 & 9 & -1 \\ 1 & 11 & 2 \\ -4 & 6 & 4 \end{bmatrix} \begin{bmatrix} c_1 \\ c_2 \\ c_3 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \\ 1 \\ 1 \end{bmatrix}$$
is consistent. The coefficient matrix has rank $3$, but the augmented matrix has rank $4$ (for example, the last row cannot be satisfied simultaneously with the others), so the system is inconsistent. Hence $p$ is not in the span of $p_1$, $p_2$, $p_3$.
