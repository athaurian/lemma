---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q046"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 46
question_label: "4.9 Exercise T1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q046.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

T1. It can be proved that a nonzero matrix $A$ has rank $k$ if and only if some $k \times k$ submatrix has a nonzero determinant and all square submatrices of larger size have determinant zero. Use this fact to find the rank of
$$A = \begin{bmatrix} 3 & -1 & 3 & 2 & 5 \\ 5 & -3 & 2 & 3 & 4 \\ 1 & -3 & -5 & 0 & -7 \\ 7 & -5 & 1 & 4 & 1 \end{bmatrix}.$$
Check your result by computing the rank of $A$ in a different way.

## Hint

The matrix is $4 \times 5$, so the rank is at most 4. Look for a $3 \times 3$ submatrix with nonzero determinant, then check the $4 \times 4$ submatrices.

## Solution

Since $m = 4$, every $4 \times 4$ submatrix is obtained by deleting one column, and every larger square submatrix is impossible. The five $4 \times 4$ submatrices all have determinant zero (for instance, the fourth row equals $R_1 - 2R_2 + 2R_3$, so the four rows are dependent).

On the other hand, the $3 \times 3$ submatrix formed by rows 1, 2, 4 and columns 1, 2, 5 is
$$\begin{bmatrix} 3 & -1 & 5 \\ 5 & -3 & 4 \\ 7 & -5 & 1 \end{bmatrix},$$
whose determinant is
$$3(-3 - (-20)) - (-1)(5 - 28) + 5(-25 - (-21)) = 3(17) + (-23) + 5(-4) = 51 - 23 - 20 = 8 \ne 0.$$
So some $3 \times 3$ submatrix is nonzero and all $4 \times 4$ submatrices are zero, which gives $\operatorname{rank}(A) = 3$.

**Check by row reduction.**
$$A \to \begin{bmatrix} 1 & 0 & \frac{7}{4} & \frac{3}{4} & 0 \\ 0 & 1 & \frac{9}{4} & \frac{1}{4} & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$
which has three nonzero rows, confirming $\operatorname{rank}(A) = 3$.
