---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 91
question_label: "6.1 Exercise 48"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q91.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 365 / book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Prove that if $v$ is a fixed vector in a real inner product space $V$, then the mapping $T : V \to R$ defined by $T(x) = \langle x, v\rangle$ is a linear transformation.

b. Let $V = R^3$ have the Euclidean inner product, and let $v$ be the vector $(1, 0, 2)$. Compute $T(1, 1, 1)$.

c. Let $V = P_2$ have the standard inner product, and let $v$ be the vector $1 + x$. Compute $T(x + x^2)$.

d. Let $V = P_2$ have the evaluation inner product at the points $x_0 = 1$, $x_1 = 0$, $x_2 = -1$, and let $v = 1 + x$. Compute $T(x + x^2)$.

## Hint

For (a) use additivity and homogeneity in the first argument. For (b)–(d) evaluate the stated inner product.

## Solution

a. $T(x+y) = \langle x+y,v\rangle = \langle x,v\rangle+\langle y,v\rangle = T(x)+T(y)$ and $T(kx) = \langle kx,v\rangle = k\langle x,v\rangle = kT(x)$, so $T$ is linear.

b. $T(1,1,1) = (1,1,1)\cdot(1,0,2) = 1+0+2 = 3$.

c. $T(x+x^2) = \langle x+x^2, 1+x\rangle = 0(1)+1(1)+1(0) = 1$.

d. Evaluate both polynomials at $1, 0, -1$: $(x+x^2)$ gives $2, 0, 0$ and $(1+x)$ gives $2, 1, 0$. Hence $T(x+x^2) = 2(2)+0(1)+0(0) = 4$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q91.py` checks the three values and linearity.
