---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 146
question_label: "8"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files: []
has_diagram: false
---

## Problem

Use the Subspace Test to determine which of the sets are subspaces of $F(-\infty, \infty)$.

(a) All functions $f$ in $F(-\infty, \infty)$ for which $f(-x) = f(x)$.

(b) All polynomials of degree 2.

## Hint

For (a) check that evenness is preserved by sums and scalar multiples. For (b) test sums and the zero polynomial.

## Solution

(a) Subspace: the set of even functions. If $f$ and $g$ are even, then $(f + g)(-x) = f(x) + g(x) = (f + g)(x)$ and $(kf)(-x) = kf(x) = (kf)(x)$, and the zero function is even.

(b) Not a subspace: the zero polynomial does not have degree 2, and $x^2 + (-x^2 + x) = x$ has degree 1 although both summands have degree 2.

## Rubric Notes

No official answer is printed for even-numbered exercises.
