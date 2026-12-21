---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q179.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 494 / book p. 480)"
rubric_files: []
has_diagram: false
---

## Problem

13. Let $T_1 : P_1 \to P_2$ be the linear transformation defined by $T_1(c_0 + c_1x) = 2c_0 - 3c_1x$ and let $T_2 : P_2 \to P_3$ be the linear transformation defined by $T_2(c_0 + c_1x + c_2x^2) = 3c_0x + 3c_1x^2 + 3c_2x^3$. Let $B = \{1, x\}$, $B' = \{1, x, x^2\}$, and $B'' = \{1, x, x^2, x^3\}$.

(a) Find $[T_2 \circ T_1]_{B'',B}$, $[T_2]_{B'',B'}$, and $[T_1]_{B',B}$.

(b) State a formula relating the matrices in part (a).

(c) Verify that the matrices in part (a) satisfy the formula you stated in part (b).

## Hint

Compute each transformation on its basis vectors. For (b) think of the matrix of a composition.

## Solution

(a) For $T_1$: $T_1(1) = 2$ and $T_1(x) = -3x$, so $[T_1]_{B',B} = \begin{bmatrix} 2 & 0 \\ 0 & -3 \\ 0 & 0 \end{bmatrix}$.

For $T_2$: $T_2(1) = 3x$, $T_2(x) = 3x^2$, $T_2(x^2) = 3x^3$, so $[T_2]_{B'',B'} = \begin{bmatrix} 0 & 0 & 0 \\ 3 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{bmatrix}$.

For $T_2 \circ T_1$: $(T_2 \circ T_1)(1) = T_2(2) = 6x$ and $(T_2 \circ T_1)(x) = T_2(-3x) = -9x^2$, so $[T_2 \circ T_1]_{B'',B} = \begin{bmatrix} 0 & 0 \\ 6 & 0 \\ 0 & -9 \\ 0 & 0 \end{bmatrix}$.

(b) $[T_2 \circ T_1]_{B'',B} = [T_2]_{B'',B'}[T_1]_{B',B}$.

(c) Indeed,
$$\begin{bmatrix} 0 & 0 & 0 \\ 3 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 0 & -3 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 6 & 0 \\ 0 & -9 \\ 0 & 0 \end{bmatrix},$$
which is $[T_2 \circ T_1]_{B'',B}$ from part (a), so the formula holds.
