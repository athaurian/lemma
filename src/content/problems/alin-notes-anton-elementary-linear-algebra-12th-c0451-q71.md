---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 71
question_label: "8.1 Exercise 7"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q71.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

$T : P_2 \to P_2$, where

a. $T(a_0+a_1x+a_2x^{2}) = a_0 + a_1(x+1) + a_2(x+1)^{2}$

b. $T(a_0+a_1x+a_2x^{2}) = (a_0+1) + (a_1+1)x + (a_2+1)x^{2}$

## Hint

For (a) expand and collect, then check whether a polynomial can map to zero. For (b) evaluate at the zero polynomial.

## Solution

**a. Linear.** $T(p) = p(x+1)$ is a change of variable, so
$$T(p+q) = (p+q)(x+1) = p(x+1)+q(x+1) = T(p)+T(q), \qquad T(kp) = (kp)(x+1) = k\,p(x+1) = kT(p).$$
Its kernel is $\{0\}$, because $p(x+1) = 0$ means $p \equiv 0$.

**b. Not linear.** $T(0) = 1 + x + x^{2} \neq 0$, while a linear transformation must map the zero polynomial to zero.
