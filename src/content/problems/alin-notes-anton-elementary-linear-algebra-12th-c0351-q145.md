---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 145
question_label: "6.2 Exercise 50"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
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

Prove that Formula (4), $\langle u, v\rangle^2 \le \langle u, u\rangle\langle v, v\rangle$, holds for all nonzero vectors $u$ and $v$ in a real inner product space $V$.

## Hint

Consider $\langle tu+v, tu+v\rangle \ge 0$ as a quadratic in $t$ and use its discriminant.

## Solution

For $t \in R$ define

$$f(t) = \langle tu+v,tu+v\rangle = \|u\|^2t^2+2\langle u,v\rangle t+\|v\|^2.$$

By positivity $f(t) \ge 0$ for all $t$. Since $u \neq 0$, $\|u\|^2 > 0$, so $f$ is a quadratic with nonnegative values, which means its discriminant cannot be positive:

$$4\langle u,v\rangle^2-4\|u\|^2\|v\|^2 \le 0.$$

Dividing by 4 gives $\langle u,v\rangle^2 \le \langle u,u\rangle\langle v,v\rangle$.
