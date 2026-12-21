---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q056"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 56
question_label: "Chapter 4 Supplementary Exercise 9"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q056.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the purpose of this exercise, let us define a "checkerboard matrix" to be a square matrix $A = [a_{ij}]$ such that
$$a_{ij} = \begin{cases} 1 & \text{if } i + j \text{ is even} \\ 0 & \text{if } i + j \text{ is odd} \end{cases}$$
Find the rank and nullity of the following checkerboard matrices.

a. The $3 \times 3$ checkerboard matrix.

b. The $4 \times 4$ checkerboard matrix.

c. The $n \times n$ checkerboard matrix.

## Hint

Look at the rows: for even $n$ there are only two distinct rows, and for odd $n$ also only two. Count the distinct nonzero rows.

## Solution

**a.** For $n = 3$,
$$A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}.$$
The first and third rows are equal, while the first and second are independent, so $\operatorname{rank}(A) = 2$ and $\operatorname{nullity}(A) = 3 - 2 = 1$.

**b.** For $n = 4$,
$$A = \begin{bmatrix} 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \end{bmatrix},$$
which has exactly two distinct nonzero rows. So $\operatorname{rank}(A) = 2$ and $\operatorname{nullity}(A) = 4 - 2 = 2$.

**c.** For $n \ge 2$, every odd row is the pattern with $1$'s in the odd positions and every even row is the pattern with $1$'s in the even positions, so there are exactly two distinct nonzero rows and
$$\operatorname{rank}(A) = 2, \qquad \operatorname{nullity}(A) = n - 2.$$
For $n = 1$, $A = [1]$ has rank $1$ and nullity $0$.
