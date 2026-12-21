---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 109
question_label: "8.2 Exercise 5"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q109.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 482 / book p. 468)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, determine whether multiplication by $A$ is one-to-one by computing the nullity of $A$ and then applying Theorem 8.2.1.

a. $A = \begin{bmatrix} 1 & -2 \\ 2 & -4 \\ -3 & 6 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & 3 & 1 & 7 \\ 2 & 7 & 2 & 4 \\ -1 & -3 & 0 & 0 \end{bmatrix}$

## Hint

Nullity $0$ means one-to-one. Compute the rank and use nullity $=$ number of columns $-$ rank.

## Solution

**a.** Every row is a multiple of $(1,-2)$, so $\operatorname{rank}(A) = 1$ and $\operatorname{nullity}(A) = 2-1 = 1 \neq 0$. Not one-to-one.

**b.** Row reduction gives rank $3$ (the rows are independent: the $3 \times 3$ submatrix of columns $1,2,3$ has determinant $1 \neq 0$), so $\operatorname{nullity}(A) = 4-3 = 1 \neq 0$. Not one-to-one.
