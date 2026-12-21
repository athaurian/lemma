---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q77.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 37-38, determine whether $A$ is invertible, and if so, find the inverse. [Hint: Solve $AX=I$ for $X$ by equating corresponding entries on the two sides.]

38. $A=\begin{bmatrix}1&1&1\\1&0&0\\0&1&1\end{bmatrix}$

## Hint

Compute the determinant first.

## Solution

$\det(A)=1(0\cdot1-0\cdot1)-1(1\cdot1-0\cdot0)+1(1\cdot1-0\cdot0)=0-1+1=0$, so $A$ is not invertible.
