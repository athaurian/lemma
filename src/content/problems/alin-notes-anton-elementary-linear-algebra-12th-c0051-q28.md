---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, how many $3\times3$ matrices $A$ can you find for which the equation is satisfied for all choices of $x$, $y$, and $z$?

28. $A\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}xy\\0\\0\end{bmatrix}$

## Hint

A matrix transformation is linear, so test the additivity property on the first component.

## Solution

There are no such matrices. If $A$ existed, the transformation would be linear, but its first component $xy$ is not: with $(x,y,z)=(1,1,0)$ and $(-1,-1,0)$ we would need $T(1,1,0)+T(-1,-1,0)=T(0,0,0)=0$, while the first components give $1+1=2\neq0$. Equivalently, $T(2,2,0)$ has first component $4$, not $2\cdot1=2$. So the answer is zero matrices.
