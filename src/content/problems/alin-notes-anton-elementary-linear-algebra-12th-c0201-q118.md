---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 118
question_label: "14"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 224)"
rubric_files: []
has_diagram: false
---

## Problem

Verify Axioms 1, 2, 3, 7, 8, 9, and 10 for the vector space given in Example 6.

## Hint

Example 6 is $F(-\infty, \infty)$ with $(f + g)(x) = f(x) + g(x)$ and $(kf)(x) = kf(x)$. Work pointwise and use the corresponding property of real numbers.

## Solution

Axioms 1: $f + g$ is defined at every $x$ since $f(x) + g(x)$ is a real number.

Axiom 2: $(f + g)(x) = f(x) + g(x) = g(x) + f(x) = (g + f)(x)$.

Axiom 3: $((f + g) + h)(x) = (f(x) + g(x)) + h(x) = f(x) + (g(x) + h(x)) = (f + (g + h))(x)$.

Axiom 7: $(k(f + g))(x) = k(f(x) + g(x)) = kf(x) + kg(x) = (kf + kg)(x)$.

Axiom 8: $((k + m)f)(x) = (k + m)f(x) = kf(x) + mf(x) = (kf + mf)(x)$.

Axiom 9: $(k(mf))(x) = k(mf(x)) = (km)f(x) = ((km)f)(x)$.

Axiom 10: $(1f)(x) = 1 \cdot f(x) = f(x)$, so $1f = f$.

Each equality is an equality of functions, checked at every point $x$.
