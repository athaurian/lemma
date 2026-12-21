---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 94
question_label: "8.1 Exercise 30"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 472 / book p. 458)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $V = C[a,b]$ be the vector space of continuous functions on $[a,b]$, and let $T : V \to V$ be the transformation defined by
$$T(f) = 5f(x) + 3\int_{a}^{x} f(t)\,dt.$$
Is $T$ a linear operator?

## Hint

Use the linearity of the definite integral with respect to the integrand.

## Solution

Yes. For functions $f, g \in V$ and a scalar $k$,
$$T(f+g) = 5(f+g)(x) + 3\int_a^x (f+g)(t)\,dt = 5f(x)+5g(x) + 3\int_a^x f(t)\,dt + 3\int_a^x g(t)\,dt = T(f)+T(g),$$
and
$$T(kf) = 5kf(x) + 3\int_a^x kf(t)\,dt = k\left(5f(x)+3\int_a^x f(t)\,dt\right) = kT(f).$$
So $T$ is linear, and since its domain and codomain are both $V$ it is a linear operator.
