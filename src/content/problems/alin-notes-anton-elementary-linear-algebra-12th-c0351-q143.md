---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 143
question_label: "6.2 Exercise 48"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that equality holds in the Cauchy–Schwarz inequality if and only if $u$ and $v$ are linearly dependent.

## Hint

One direction is immediate from $\|cv\| = |c|\,\|v\|$. For the other, use the proof of the inequality and the discriminant condition.

## Solution

If $u$ and $v$ are linearly dependent, say $u = cv$, then

$$|\langle u,v\rangle| = |c|\,\|v\|^2 = \|cv\|\,\|v\| = \|u\|\,\|v\|,$$

so equality holds.

Conversely, suppose equality holds. If $v = 0$ the vectors are dependent, so assume $v\neq 0$. In the proof of the Cauchy–Schwarz inequality the quadratic

$$f(t) = \langle tu+v,tu+v\rangle = \|u\|^2t^2+2\langle u,v\rangle t+\|v\|^2$$

is nonnegative for all $t$. Equality in the inequality means its discriminant is zero, so $f$ has a repeated real root $t_0$ and

$$f(t_0) = \|t_0u+v\|^2 = 0 \implies t_0u+v = 0,$$

which makes $u$ and $v$ linearly dependent.
