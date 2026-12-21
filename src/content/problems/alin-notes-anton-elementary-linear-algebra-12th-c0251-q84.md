---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 84
question_label: "4.6 Exercise 19"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q84.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by $A$ and find the dimension of the subspace of $\mathbb{R}^3$ consisting of all vectors $\mathbf{x}$ for which $T_A(\mathbf{x}) = \mathbf{0}$.

a. $A = \begin{bmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 1 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & 2 & 0 \\ 1 & 2 & 0 \\ 1 & 2 & 0 \end{bmatrix}$

c. $A = \begin{bmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix}$

## Hint

The subspace is the null space of $A$, so its dimension is $3 - \operatorname{rank}(A)$.

## Solution

**a.** The second and third rows are equal, so $\operatorname{rank}(A) = 2$ and the dimension is $3 - 2 = 1$. Indeed the null space is spanned by $(1, -1, -1)$.

**b.** All three rows are equal and nonzero, so $\operatorname{rank}(A) = 1$ and the dimension is $3 - 1 = 2$.

**c.** The matrix is lower triangular with diagonal entries $1, 1, 1$, so $\det(A) = 1 \neq 0$ and $\operatorname{rank}(A) = 3$. The dimension of the null space is $0$.
