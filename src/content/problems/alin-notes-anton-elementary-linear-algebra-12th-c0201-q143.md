---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 143
question_label: "5"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 232)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Use the Subspace Test to determine which of the sets are subspaces of $P_3$.

(a) All polynomials $a_0 + a_1x + a_2x^2 + a_3x^3$ for which $a_0 = 0$.

(b) All polynomials $a_0 + a_1x + a_2x^2 + a_3x^3$ for which $a_0 + a_1 + a_2 + a_3 = 0$.

## Hint

Each condition is linear in the coefficients, so check it against sums and scalar multiples.

## Solution

(a) Subspace: the zero polynomial has $a_0 = 0$, and the constant term of a sum or scalar multiple is the sum or multiple of the constant terms.

(b) Subspace: the condition is $p(1) = 0$, and if $p(1) = q(1) = 0$ then $(p + q)(1) = 0$ and $(kp)(1) = 0$, while the zero polynomial satisfies it.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): (a), (b)
