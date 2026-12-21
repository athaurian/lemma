---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 184
question_label: "8.4 Exercise 2"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q184.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 498 / book p. 484)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to P_1$ be the linear transformation defined by
$$T(a_0+a_1x+a_2x^{2}) = (a_0+a_1) - (2a_1+3a_2)x.$$
a. Find the matrix for the linear transformation $T$ relative to the standard bases $B = \{1, x, x^{2}\}$ and $B' = \{1, x\}$ for $P_2$ and $P_1$.

b. Verify that the matrix $[T]_{B',B}$ obtained in part (a) satisfies Formula (5) for every vector $\mathbf{x} = c_0+c_1x+c_2x^{2}$ in $P_2$.

## Hint

Compute $T(1) = 1$, $T(x) = 1-2x$, and $T(x^{2}) = -3x$ and use them as columns.

## Solution

**a.**
$$T(1) = 1, \quad T(x) = 1-2x, \quad T(x^{2}) = -3x \quad\Rightarrow\quad [T]_{B',B} = \begin{bmatrix} 1 & 1 & 0 \\ 0 & -2 & -3 \end{bmatrix}.$$

**b.** For $\mathbf{x} = c_0+c_1x+c_2x^{2}$,
$$[T]_{B',B}\begin{bmatrix} c_0 \\ c_1 \\ c_2 \end{bmatrix} = \begin{bmatrix} c_0+c_1 \\ -2c_1-3c_2 \end{bmatrix} = [T(\mathbf{x})]_{B'},$$
since $T(\mathbf{x}) = (c_0+c_1) - (2c_1+3c_2)x$.
