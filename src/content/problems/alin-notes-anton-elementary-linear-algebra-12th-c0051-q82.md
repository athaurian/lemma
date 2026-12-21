---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

43. (a) Show that if $A$ is invertible and $AB=AC$, then $B=C$.

(b) Explain why part (a) and Example 3 do not contradict one another.

## Hint

Multiply the equation by $A^{-1}$ on the left, and recall what Example 3 assumes about $A$.

## Solution

(a) Multiplying $AB=AC$ on the left by $A^{-1}$ gives $A^{-1}AB=A^{-1}AC$, that is, $B=C$.

(b) In Example 3 the matrix $A=\begin{bmatrix}0&1\\0&2\end{bmatrix}$ is singular (its determinant is $0$), so the cancellation step is not available there. Part (a) requires $A$ to be invertible.
