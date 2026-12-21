---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 154
question_label: "16"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files: []
has_diagram: false
---

## Problem

Use the Subspace Test to determine which of the sets are subspaces of $P_\infty$.

(a) All polynomials with even coefficients.

(b) All polynomials whose coefficients sum to 0.

(c) All polynomials of even degree.

## Hint

For (a) test scalar multiplication by $1/2$. For (b) read the condition as $p(1) = 0$. For (c) test sums.

## Solution

(a) Not a subspace over the reals: $p(x) = 2$ has an even coefficient, but $\tfrac{1}{2}p(x) = 1$ does not (its coefficient $1$ is odd).

(b) Subspace: the condition is $p(1) = 0$, and $(p + q)(1) = p(1) + q(1) = 0$, $(kp)(1) = kp(1) = 0$, while the zero polynomial satisfies it.

(c) Not a subspace: $x^2$ and $-x^2 + x$ both have even degree, but their sum $x$ has odd degree. The zero polynomial also has no even degree.

## Rubric Notes

No official answer is printed for even-numbered exercises.
