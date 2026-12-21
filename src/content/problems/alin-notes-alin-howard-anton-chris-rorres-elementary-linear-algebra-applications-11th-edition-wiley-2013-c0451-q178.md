---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q178.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 494 / book p. 480)"
rubric_files: []
has_diagram: false
---

## Problem

12. Let $T_1 : P_1 \to P_2$ be the linear transformation defined by $T_1(p(x)) = xp(x)$ and let $T_2 : P_2 \to P_2$ be the linear operator defined by $T_2(p(x)) = p(2x + 1)$. Let $B = \{1, x\}$ and $B' = \{1, x, x^2\}$ be the standard bases for $P_1$ and $P_2$.

(a) Find $[T_2 \circ T_1]_{B',B}$, $[T_2]_{B'}$, and $[T_1]_{B',B}$.

(b) State a formula relating the matrices in part (a).

(c) Verify that the matrices in part (a) satisfy the formula you stated in part (b).

## Hint

Compute each transformation on its basis vectors and read coordinates. For (b) think of the matrix of a composition.

## Solution

(a) For $T_1$: $T_1(1) = x$ and $T_1(x) = x^2$, so $[T_1]_{B',B} = \begin{bmatrix} 0 & 0 \\ 1 & 0 \\ 0 & 1 \end{bmatrix}$.

For $T_2$: $T_2(1) = 1$, $T_2(x) = 1 + 2x$, $T_2(x^2) = 1 + 4x + 4x^2$, so $[T_2]_{B'} = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 4 \\ 0 & 0 & 4 \end{bmatrix}$.

For $T_2 \circ T_1$: $(T_2 \circ T_1)(1) = T_2(x) = 1 + 2x$ and $(T_2 \circ T_1)(x) = T_2(x^2) = 1 + 4x + 4x^2$, so $[T_2 \circ T_1]_{B',B} = \begin{bmatrix} 1 & 1 \\ 2 & 4 \\ 0 & 4 \end{bmatrix}$.

(b) $[T_2 \circ T_1]_{B',B} = [T_2]_{B'}[T_1]_{B',B}$.

(c) Indeed,
$$\begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 4 \\ 0 & 0 & 4 \end{bmatrix}\begin{bmatrix} 0 & 0 \\ 1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 2 & 4 \\ 0 & 4 \end{bmatrix},$$
which is $[T_2 \circ T_1]_{B',B}$ from part (a), so the formula holds.
