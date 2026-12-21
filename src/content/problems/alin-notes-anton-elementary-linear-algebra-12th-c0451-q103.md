---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 103
question_label: "8.1 Exercise 39"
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

Let $q_0(x)$ be a fixed polynomial of degree $m$, and define a function $T$ with domain $P_n$ by the formula $T(p(x)) = p(q_0(x))$. Prove that $T$ is a linear transformation.

## Hint

Use the definitions of polynomial addition and scalar multiplication before substituting.

## Solution

For polynomials $p, q \in P_n$ and a scalar $k$,
$$T(p+q) = (p+q)(q_0(x)) = p(q_0(x)) + q(q_0(x)) = T(p) + T(q),$$
$$T(kp) = (kp)(q_0(x)) = k\,p(q_0(x)) = kT(p),$$
because evaluating a sum or scalar multiple of polynomials at a fixed polynomial means evaluating each term and adding or scaling the results. Hence $T$ is linear. (Note that $T(p)$ has degree at most $nm$, so the codomain is larger than $P_n$, but linearity only concerns the domain.)
