---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q025"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 25
question_label: "4.9 Exercise 25"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q025.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

25. Are there values of $r$ and $s$ for which
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & r - 2 & 2 \\ 0 & s - 1 & r + 2 \\ 0 & 0 & 3 \end{bmatrix}$$
has rank 1? Has rank 2? If so, find those values.

## Hint

The rank is the size of the largest nonzero minor. Examine the $3 \times 3$ minors of $A$, keeping in mind that the first and third columns are never multiples of each other.

## Solution

**Rank 1 is impossible.** The first column is $\mathbf{e}_1$ and the third column is $(0, 2, r + 2, 3)^T$. If the rank were 1, every column would have to be a multiple of $\mathbf{e}_1$, but the third column has nonzero entries $2$ and $3$ below the first row.

**Rank 2.** Since $n = 3$, $\operatorname{rank}(A) = 2$ exactly when all $3 \times 3$ minors vanish and some $2 \times 2$ minor is nonzero. Consider the $3 \times 3$ minors:
- rows 1, 2, 4: $\det\begin{bmatrix} 1 & 0 & 0 \\ 0 & r - 2 & 2 \\ 0 & 0 & 3 \end{bmatrix} = 3(r - 2)$.
- rows 1, 3, 4: $\det\begin{bmatrix} 1 & 0 & 0 \\ 0 & s - 1 & r + 2 \\ 0 & 0 & 3 \end{bmatrix} = 3(s - 1)$.
- rows 1, 2, 3: $\det\begin{bmatrix} 1 & 0 & 0 \\ 0 & r - 2 & 2 \\ 0 & s - 1 & r + 2 \end{bmatrix} = (r - 2)(r + 2) - 2(s - 1)$.
- rows 2, 3, 4: the first column is zero, so the determinant is 0.

All must vanish, so $r = 2$ and $s = 1$. Conversely, with $r = 2$ and $s = 1$,
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 4 \\ 0 & 0 & 3 \end{bmatrix},$$
which has rank 2 (the columns are $e_1$ and $(0,2,4,3)^T$).

So the answer is: rank 1 never occurs, and rank 2 occurs exactly when $r = 2$ and $s = 1$. For all other values of $r$ and $s$ the rank is 3.
