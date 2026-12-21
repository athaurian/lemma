---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 85
question_label: "4.6 Exercise 20"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q85.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, let $T_A$ be multiplication by $A$ and find the dimension of the subspace $\mathbb{R}^4$ consisting of all vectors $\mathbf{x}$ for which $T_A(\mathbf{x}) = \mathbf{0}$.

a. $A = \begin{bmatrix} 1 & 0 & 2 & -1 \\ -1 & 4 & 0 & 0 \end{bmatrix}$

b. $A = \begin{bmatrix} 0 & 0 & 1 & 1 \\ -1 & 1 & 0 & 0 \\ 1 & 0 & 0 & 1 \end{bmatrix}$

## Hint

The dimension is the nullity, $4 - \operatorname{rank}(A)$.

## Solution

**a.** The two rows are not multiples of one another, so $\operatorname{rank}(A) = 2$ and the nullity is $4 - 2 = 2$.

**b.** The first three columns form the matrix
$$\begin{bmatrix} 0 & 0 & 1 \\ -1 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix},$$
whose determinant is $-1 \neq 0$. Thus $\operatorname{rank}(A) = 3$ and the nullity is $4 - 3 = 1$.
