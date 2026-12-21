---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 165
question_label: "8.3 Exercise 10"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q165.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 490 / book p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Find an isomorphism between the vector space of all polynomials of degree at most $3$ such that $p(0) = 0$ and $\mathbb{R}^{3}$.

b. Find an isomorphism between the vector spaces $\operatorname{span}\{1, \sin(x), \cos(x)\}$ and $\mathbb{R}^{3}$.

## Hint

Assign to each vector its coordinates relative to a natural basis.

## Solution

**a.** Every $p$ with $p(0) = 0$ has the form $p(x) = a_1x + a_2x^{2} + a_3x^{3}$. The map
$$T(p) = (a_1, a_2, a_3)$$
is linear and invertible, hence an isomorphism onto $\mathbb{R}^{3}$.

**b.** Every vector is uniquely $a + b\sin x + c\cos x$ (the functions are independent). The coordinate map
$$T(a + b\sin x + c\cos x) = (a, b, c)$$
is an isomorphism.
