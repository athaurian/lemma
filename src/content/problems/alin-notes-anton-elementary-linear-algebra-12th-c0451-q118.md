---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 118
question_label: "8.2 Exercise 14"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q118.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–14, use Theorem 8.2.3 to determine whether multiplication by $A$ is one-to-one, onto, both, or neither. Justify your answer.

a. $A = \begin{bmatrix} 9 & -3 \\ -4 & 2 \\ 1 & 1 \end{bmatrix}$

b. $A = \begin{bmatrix} 3 & -3 & 1 & 1 \\ 6 & -6 & 0 & 2 \\ 9 & -9 & 1 & 3 \end{bmatrix}$

c. $A = \begin{bmatrix} 3 & -9 \\ -1 & 3 \end{bmatrix}$

d. $A = \begin{bmatrix} 2 & 3 & 8 \\ 0 & 1 & 4 \\ 0 & 0 & 1 \end{bmatrix}$

## Hint

Compare rank with the number of columns (for one-to-one) and with the number of rows (for onto).

## Solution

**a.** The two columns are independent and there are more rows than columns, so $T_A : \mathbb{R}^{2} \to \mathbb{R}^{3}$ is **one-to-one, not onto**.

**b.** Row reduction gives rank $2$ (for instance the first two columns are dependent and the matrix has only two pivots), which is less than both $3$ rows and $4$ columns. **Neither.**

**c.** $\det A = 9 - 9 = 0$, so rank $1$ and the columns are dependent and do not span $\mathbb{R}^{2}$. **Neither.**

**d.** $A$ is upper triangular with nonzero diagonal, so $\det A = 2 \neq 0$. **Both.**
