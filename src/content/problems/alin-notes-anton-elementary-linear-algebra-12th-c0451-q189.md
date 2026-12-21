---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 189
question_label: "8.4 Exercise 7"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q189.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 499 / book p. 485)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to P_2$ be the linear operator $T(p(x)) = p(2x+1)$, that is,
$$T(c_0+c_1x+c_2x^{2}) = c_0 + c_1(2x+1) + c_2(2x+1)^{2}.$$
a. Find $[T]_B$ with respect to the basis $B = \{1, x, x^{2}\}$.

b. Use the three-step procedure illustrated in Example 2 to compute $T(2-3x+4x^{2})$.

c. Check the result obtained in part (b) by computing $T(2-3x+4x^{2})$ directly.

## Hint

Expand $T(1)$, $T(x)$, and $T(x^{2})$ in powers of $x$ to get the columns of $[T]_B$.

## Solution

**a.** $T(1) = 1$, $T(x) = 1+2x$, $T(x^{2}) = 1+4x+4x^{2}$, so
$$[T]_B = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 4 \\ 0 & 0 & 4 \end{bmatrix}.$$

**b.** $[p]_B = (2,-3,4)^{T}$ and $[T]_B[p]_B = (2-3+4,\ -6+16,\ 16)^{T} = (3, 10, 16)^{T}$, so $T(p) = 3+10x+16x^{2}$.

**c.** Directly,
$$T(2-3x+4x^{2}) = 2 - 3(2x+1) + 4(2x+1)^{2} = 2-6x-3+16x^{2}+16x+4 = 3+10x+16x^{2},$$
which agrees with part (b).
