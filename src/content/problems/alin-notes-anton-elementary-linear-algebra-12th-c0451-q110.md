---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 110
question_label: "8.2 Exercise 6"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q110.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 482 / book p. 468)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, determine whether multiplication by $A$ is one-to-one by computing the nullity of $A$ and then applying Theorem 8.2.1.

a. $A = \begin{bmatrix} 1 & 2 \\ 2 & 7 \\ 3 & 9 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & -3 & 6 & 1 \\ 0 & 1 & 2 & 4 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

## Hint

For each matrix compare the rank with the number of columns.

## Solution

**a.** The two columns are not multiples of each other, so $\operatorname{rank}(A) = 2$ and $\operatorname{nullity}(A) = 2-2 = 0$. Multiplication by $A$ is one-to-one.

**b.** The rows are independent (the matrix is already in echelon form with three pivots), so $\operatorname{rank}(A) = 3$ and $\operatorname{nullity}(A) = 4-3 = 1 \neq 0$. Multiplication by $A$ is not one-to-one.
