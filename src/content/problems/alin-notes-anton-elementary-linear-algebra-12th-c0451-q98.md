---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 98
question_label: "8.1 Exercise 34"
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

In each part, determine whether the mapping $T : P_n \to P_n$ is linear.

a. $T(p(x)) = p(x+1)$

b. $T(p(x)) = p(x) + 1$

## Hint

For (a) use the definition of function addition. For (b) evaluate at the zero polynomial.

## Solution

**a. Linear.** $T(p+q) = (p+q)(x+1) = p(x+1)+q(x+1) = T(p)+T(q)$ and $T(kp) = kp(x+1) = kT(p)$.

**b. Not linear.** $T(0) = 1 \neq 0$.
