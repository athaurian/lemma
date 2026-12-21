---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 60
question_label: "7.1 Exercise 11"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q60.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

11. What conditions must $a$ and $b$ satisfy for the matrix
$$\begin{bmatrix} a+b & b-a \\ a-b & b+a \end{bmatrix}$$
to be orthogonal?

## Hint

Write $A$ for the matrix and compute $A^TA$. The off-diagonal entries simplify to zero, so only the diagonal condition remains.

## Solution

Let $A = \begin{bmatrix} a+b & b-a \\ a-b & b+a \end{bmatrix}$. Then
$$A^TA = \begin{bmatrix} (a+b)^2+(a-b)^2 & (a+b)(b-a)+(a-b)(b+a) \\ (b-a)(a+b)+(b+a)(a-b) & (b-a)^2+(b+a)^2 \end{bmatrix} = \begin{bmatrix} 2(a^2+b^2) & 0 \\ 0 & 2(a^2+b^2) \end{bmatrix}.$$
The off-diagonal entries vanish for every choice of $a$ and $b$. The matrix is orthogonal exactly when $2(a^2+b^2) = 1$, that is,
$$a^2+b^2 = \frac{1}{2}.$$
