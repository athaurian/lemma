---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 195
question_label: "8.4 Exercise 13"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q195.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 499 / book p. 485)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_1 : P_1 \to P_2$ be the linear transformation defined by
$$T_1(c_0+c_1x) = 2c_0 - 3c_1x$$
and let $T_2 : P_2 \to P_3$ be the linear transformation defined by
$$T_2(c_0+c_1x+c_2x^{2}) = 3c_0x + 3c_1x^{2} + 3c_2x^{3}.$$
Let $B = \{1,x\}$, $B'' = \{1,x,x^{2}\}$, and $B' = \{1,x,x^{2},x^{3}\}$.

a. Find $[T_2 \circ T_1]_{B',B}$, $[T_2]_{B',B''}$, and $[T_1]_{B'',B}$.

b. State a formula relating the matrices in part (a).

c. Verify that the matrices in part (a) satisfy the formula you stated in part (b).

## Hint

The formula is $[T_2 \circ T_1]_{B',B} = [T_2]_{B',B''}\,[T_1]_{B'',B}$.

## Solution

**a.**
$$[T_1]_{B'',B} = \begin{bmatrix} 2 & 0 \\ 0 & -3 \\ 0 & 0 \end{bmatrix}, \qquad [T_2]_{B',B''} = \begin{bmatrix} 0 & 0 & 0 \\ 3 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{bmatrix}, \qquad [T_2 \circ T_1]_{B',B} = \begin{bmatrix} 0 & 0 \\ 6 & 0 \\ 0 & -9 \\ 0 & 0 \end{bmatrix}.$$

**b.** $[T_2 \circ T_1]_{B',B} = [T_2]_{B',B''}\,[T_1]_{B'',B}$.

**c.**
$$\begin{bmatrix} 0 & 0 & 0 \\ 3 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 0 & -3 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 6 & 0 \\ 0 & -9 \\ 0 & 0 \end{bmatrix}.$$
