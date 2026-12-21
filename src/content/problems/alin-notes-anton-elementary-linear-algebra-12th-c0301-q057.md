---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q057"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 57
question_label: "Chapter 4 Supplementary Exercise 10"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q057.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the purpose of this exercise, let us define an "$X$-matrix" to be a square matrix with an odd number of rows and columns that has $0$'s everywhere except on the two diagonals where it has $1$'s. Find the rank and nullity of the following $X$-matrices.

a. $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$

b. $\begin{bmatrix} 1 & 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 & 1 \end{bmatrix}$

c. the $X$-matrix of size $(2n + 1) \times (2n + 1)$

## Hint

For the $5 \times 5$ case, look at which rows are equal, and guess that each pair of symmetric positions contributes one independent row plus a duplicate.

## Solution

**a.** The first and third rows are equal, and the first two rows are independent, so the rank is $2$ and the nullity is $3 - 2 = 1$.

**b.** Rows $1$ and $5$ are equal, and rows $2$ and $4$ are equal, while rows $1$, $2$, and $3$ are independent. So the rank is $3$ and the nullity is $5 - 3 = 2$.

**c.** In the $(2n + 1) \times (2n + 1)$ $X$-matrix, row $i$ equals row $2n + 2 - i$ for each $i$, and the rows $1, 2, \ldots, n + 1$ (the middle row is $n + 1$) are independent: row $i$ has its nonzero entries in columns $i$ and $2n + 2 - i$, which are distinct leading positions. Hence
$$\operatorname{rank} = n + 1, \qquad \operatorname{nullity} = (2n + 1) - (n + 1) = n.$$
