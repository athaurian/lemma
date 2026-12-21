---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 45
question_label: "45"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

45. (a) Show that if $A$, $B$, and $A+B$ are invertible matrices with the same size, then
$$A(A^{-1}+B^{-1})B(A+B)^{-1}=I$$
(b) What does the result in part (a) tell you about the matrix $A^{-1}+B^{-1}$?

## Hint

Distribute $A(A^{-1}+B^{-1})B$ and simplify.

## Solution

(a) Distributing,
$$A(A^{-1}+B^{-1})B=AA^{-1}B+AB^{-1}B=B+A=A+B,$$
so $A(A^{-1}+B^{-1})B(A+B)^{-1}=(A+B)(A+B)^{-1}=I$.

(b) The identity shows that $A^{-1}+B^{-1}$ is invertible, with inverse $B(A+B)^{-1}A$ (obtained by multiplying the equation $A(A^{-1}+B^{-1})B=A+B$ by $A^{-1}$ on the left and $B^{-1}$ on the right).
