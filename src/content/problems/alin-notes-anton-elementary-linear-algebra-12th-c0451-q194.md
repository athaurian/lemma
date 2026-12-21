---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 194
question_label: "8.4 Exercise 12"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q194.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 499 / book p. 485)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_1 : P_1 \to P_2$ be the linear transformation defined by $T_1(p(x)) = xp(x)$ and let $T_2 : P_2 \to P_2$ be the linear operator defined by $T_2(p(x)) = p(2x+1)$. Let $B = \{1,x\}$ and $B' = \{1,x,x^{2}\}$ be the standard bases for $P_1$ and $P_2$.

a. Find $[T_2 \circ T_1]_{B',B}$, $[T_2]_{B'}$, and $[T_1]_{B',B}$.

b. State a formula relating the matrices in part (a).

c. Verify that the matrices in part (a) satisfy the formula you stated in part (b).

## Hint

The formula is $[T_2 \circ T_1]_{B',B} = [T_2]_{B'}\,[T_1]_{B',B}$.

## Solution

**a.**
$$[T_1]_{B',B} = \begin{bmatrix} 0 & 0 \\ 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad [T_2]_{B'} = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 4 \\ 0 & 0 & 4 \end{bmatrix}, \qquad [T_2 \circ T_1]_{B',B} = \begin{bmatrix} 1 & 1 \\ 2 & 4 \\ 0 & 4 \end{bmatrix}.$$

**b.** $[T_2 \circ T_1]_{B',B} = [T_2]_{B'}\,[T_1]_{B',B}$.

**c.** Indeed,
$$\begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 4 \\ 0 & 0 & 4 \end{bmatrix}\begin{bmatrix} 0 & 0 \\ 1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 2 & 4 \\ 0 & 4 \end{bmatrix}.$$
