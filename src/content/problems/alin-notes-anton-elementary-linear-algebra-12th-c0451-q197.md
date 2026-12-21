---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 197
question_label: "8.4 Exercise 15"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q197.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 499 / book p. 485)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to M_{22}$ be the linear transformation defined by
$$T(p) = \begin{bmatrix} p(0) & p(1) \\ p(-1) & p(0) \end{bmatrix},$$
let $B$ be the standard basis for $M_{22}$, and let $B' = \{1, x, x^{2}\}$, $B'' = \{1, 1+x, 1+x^{2}\}$ be bases for $P_2$.

a. Find $[T]_{B,B'}$ and $[T]_{B,B''}$.

b. For the matrices obtained in part (a), find $T(2+2x+x^{2})$ using the three-step procedure illustrated in Example 2.

c. Check the results obtained in part (b) by computing $T(2+2x+x^{2})$ directly.

## Hint

For $[T]_{B,B'}$ the columns are $[T(1)]_B$, $[T(x)]_B$, $[T(x^{2})]_B$. For $[T]_{B,B''}$ use $T(1)$, $T(1+x)$, $T(1+x^{2})$.

## Solution

**a.**
$$[T]_{B,B'} = \begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 1 \\ 1 & -1 & 1 \\ 1 & 0 & 0 \end{bmatrix}, \qquad [T]_{B,B''} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 2 \\ 1 & 0 & 2 \\ 1 & 1 & 1 \end{bmatrix}.$$

**b.** With $B'$: $[p]_{B'} = (2,2,1)^{T}$ and $[T]_{B,B'}[p]_{B'} = (2,5,1,2)^{T}$, which reconstructs to $\begin{bmatrix} 2 & 5 \\ 1 & 2 \end{bmatrix}$.
With $B''$: $p = -1\cdot 1 + 2(1+x) + 1(1+x^{2})$, so $[p]_{B''} = (-1,2,1)^{T}$ and $[T]_{B,B''}[p]_{B''} = (2,5,1,2)^{T}$, the same result.

**c.** Directly, $p(0) = 2$, $p(1) = 5$, $p(-1) = 1$, so $T(p) = \begin{bmatrix} 2 & 5 \\ 1 & 2 \end{bmatrix}$, which agrees.
