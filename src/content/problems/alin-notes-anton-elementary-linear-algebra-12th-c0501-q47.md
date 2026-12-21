---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q47.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, express the matrix as a product of elementary matrices, and then describe the effect of multiplication by $A$ in terms of shears, compressions, expansions, and reflections.

$$A = \begin{bmatrix} 0 & -2 \\ 4 & 0 \end{bmatrix}$$

## Hint

Interchange the rows first to bring the matrix to diagonal form.

## Solution

Interchanging the rows gives $\begin{bmatrix} 4 & 0 \\ 0 & -2 \end{bmatrix}$, so with $S = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$,

$$A = S\begin{bmatrix} 4 & 0 \\ 0 & -2 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 4 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$

Reading right to left: reflect about the $x$-axis, expand by a factor 4 in the $x$-direction and by a factor 2 in the $y$-direction, then reflect about the line $y = x$.
