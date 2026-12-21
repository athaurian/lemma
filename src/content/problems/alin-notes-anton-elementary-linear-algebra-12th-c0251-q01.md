---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 1
question_label: "4.4 Exercise 4"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q01.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, determine whether the vectors are linearly independent or are linearly dependent in $P_2$.

a. $2 - x + 4x^2$, $3 + 6x + 2x^2$, $2 + 10x - 4x^2$

b. $1 + 3x + 3x^2$, $x + 4x^2$, $5 + 6x + 3x^2$, $7 + 2x - x^2$

## Hint

Replace each polynomial by its coefficient vector relative to the standard basis $1, x, x^2$ and compare the number of vectors with the dimension of $P_2$.

## Solution

Use coefficient vectors in $\mathbb{R}^3$.

**a.** The vectors are $(2, -1, 4)$, $(3, 6, 2)$, and $(2, 10, -4)$. The matrix with these columns has determinant
$$\det\begin{bmatrix} 2 & 3 & 2 \\ -1 & 6 & 10 \\ 4 & 2 & -4 \end{bmatrix} = -32 \neq 0,$$
so the three polynomials are linearly independent.

**b.** The vectors are $(1, 3, 3)$, $(0, 1, 4)$, $(5, 6, 3)$, and $(7, 2, -1)$. These are four vectors in the three-dimensional space $\mathbb{R}^3$, so they are linearly dependent (their rank is $3$).
