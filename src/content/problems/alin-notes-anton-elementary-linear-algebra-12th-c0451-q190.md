---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 190
question_label: "8.4 Exercise 8"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q190.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 499 / book p. 485)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to P_3$ be the linear transformation defined by $T(p(x)) = xp(x-3)$, that is,
$$T(c_0+c_1x+c_2x^{2}) = x\left(c_0 + c_1(x-3) + c_2(x-3)^{2}\right).$$
a. Find $[T]_{B',B}$ relative to the bases $B = \{1, x, x^{2}\}$ and $B' = \{1, x, x^{2}, x^{3}\}$.

b. Use the three-step procedure illustrated in Example 2 to compute $T(1+x-x^{2})$.

c. Check the result obtained in part (b) by computing $T(1+x-x^{2})$ directly.

## Hint

$T(1) = x$, $T(x) = x(x-3)$, $T(x^{2}) = x(x-3)^{2}$. Expand each.

## Solution

**a.** $T(1) = x$, $T(x) = x^{2}-3x$, $T(x^{2}) = x^{3}-6x^{2}+9x$, so
$$[T]_{B',B} = \begin{bmatrix} 0 & 0 & 0 \\ 1 & -3 & 9 \\ 0 & 1 & -6 \\ 0 & 0 & 1 \end{bmatrix}.$$

**b.** $[p]_B = (1,1,-1)^{T}$ and $[T]_{B',B}[p]_B = (0, -11, 7, -1)^{T}$, so $T(p) = -11x+7x^{2}-x^{3}$.

**c.** Directly, $x\left(1 + (x-3) - (x-3)^{2}\right) = x(-11+7x-x^{2}) = -11x+7x^{2}-x^{3}$, which agrees.
