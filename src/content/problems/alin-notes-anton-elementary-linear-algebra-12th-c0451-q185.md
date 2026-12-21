---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 185
question_label: "8.4 Exercise 3"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q185.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 498 / book p. 484)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to P_2$ be the linear operator defined by
$$T(a_0+a_1x+a_2x^{2}) = a_0 + a_1(x-1) + a_2(x-1)^{2}.$$
a. Find the matrix for the linear transformation $T$ relative to the standard basis $B = \{1, x, x^{2}\}$ for $P_2$.

b. Verify that the matrix $[T]_B$ obtained in part (a) satisfies Formula (8) for every vector $\mathbf{x} = a_0+a_1x+a_2x^{2}$ in $P_2$.

## Hint

Expand each image: $T(1) = 1$, $T(x) = x-1$, $T(x^{2}) = (x-1)^{2}$.

## Solution

**a.** $T(1) = 1$, $T(x) = -1+x$, $T(x^{2}) = 1-2x+x^{2}$, so
$$[T]_B = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{bmatrix}.$$

**b.** Multiplying,
$$[T]_B\begin{bmatrix} a_0 \\ a_1 \\ a_2 \end{bmatrix} = \begin{bmatrix} a_0-a_1+a_2 \\ a_1-2a_2 \\ a_2 \end{bmatrix},$$
which is the coordinate vector of
$$T(\mathbf{x}) = a_0 + a_1(x-1) + a_2(x-1)^{2} = (a_0-a_1+a_2) + (a_1-2a_2)x + a_2x^{2}.$$
