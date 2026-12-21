---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 92
question_label: "4.6 Exercise 27"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q92.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, let $S$ be the standard basis for $P_2$. Use the results proved in Exercises 22 and 23 to find a basis for the subspace of $P_2$ spanned by the given vectors.

a. $-1 + x - 2x^2$, $3 + 3x + 6x^2$, $9$

b. $1 + x$, $x^2$, $2 + 2x + 3x^2$

c. $1 + x - 3x^2$, $2 + 2x - 6x^2$, $3 + 3x - 9x^2$

## Hint

Relative to the standard basis, the coordinate vectors are just the coefficient vectors. Find a basis of their span in $\mathbb{R}^3$ and read the corresponding polynomials.

## Solution

**a.** The coordinate vectors are $(-1, 1, -2)$, $(3, 3, 6)$, $(9, 0, 0)$. Their matrix has determinant $108 \neq 0$, so they are independent and span all of $\mathbb{R}^3$. A basis is the full set $\{-1 + x - 2x^2,\ 3 + 3x + 6x^2,\ 9\}$.

**b.** The coordinate vectors are $(1, 1, 0)$, $(0, 0, 1)$, $(2, 2, 3)$, and $(2, 2, 3) = 2(1, 1, 0) + 3(0, 0, 1)$. A basis is $\{1 + x,\ x^2\}$.

**c.** The coordinate vectors are $(1, 1, -3)$, $(2, 2, -6)$, $(3, 3, -9)$, all multiples of $(1, 1, -3)$. A basis is $\{1 + x - 3x^2\}$.
