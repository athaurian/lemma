---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q034"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 34
question_label: "4.9 Exercise 34"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q034.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

34. Find matrices $A$ and $B$ for which $\operatorname{rank}(A) = \operatorname{rank}(B)$, but $\operatorname{rank}(A^2) \ne \operatorname{rank}(B^2)$.

## Hint

Rank is preserved by squaring only for some matrices. Try a nonzero nilpotent matrix and a nonzero idempotent matrix.

## Solution

Take
$$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix},\qquad B = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}.$$
Both have rank 1, since each has a nonzero entry. But
$$A^2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix},\qquad B^2 = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} = B,$$
so $\operatorname{rank}(A^2) = 0$ while $\operatorname{rank}(B^2) = 1$.
