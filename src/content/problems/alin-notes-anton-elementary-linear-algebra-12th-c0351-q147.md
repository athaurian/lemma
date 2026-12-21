---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 147
question_label: "6.2 Exercise 52"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q147.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to P_2$ be the linear transformation defined by

$$T(a+bx+cx^2) = 3a-cx^2$$

and let $p = 1+x$.

a. Assuming that $P_2$ has the standard inner product, find all vectors $q$ in $P_2$ such that $\langle p, q\rangle = \langle T(p), T(q)\rangle$.

b. Assuming that $P_2$ has the evaluation inner product at the points $x_0 = -1$, $x_1 = 0$, $x_2 = 1$, find all vectors $q$ in $P_2$ such that $\langle p, q\rangle = \langle T(p), T(q)\rangle$.

## Hint

Write $q = a+bx+cx^2$, so $T(q) = 3a-cx^2$ and $T(p) = 3$. Then compute both inner products.

## Solution

$p = 1+x$ gives $T(p) = 3$. Write $q = a+bx+cx^2$, so $T(q) = 3a-cx^2$.

a. Standard inner product: $\langle p,q\rangle = a+b$ and $\langle T(p),T(q)\rangle = 3\cdot 3a = 9a$. Equality gives $a+b = 9a$, that is $b = 8a$. Hence

$$q = a(1+8x)+cx^2, \quad a, c \in R.$$

b. Evaluation at $-1, 0, 1$: $p$ takes values $0, 1, 2$ and $q$ takes values $a-b+c$, $a$, $a+b+c$, so

$$\langle p,q\rangle = 0 + a + 2(a+b+c) = 3a+2b+2c.$$

$T(p) = 3$ and $T(q)$ takes values $3a-c$, $3a$, $3a-c$, so

$$\langle T(p),T(q)\rangle = 3(3a-c)+3(3a)+3(3a-c) = 27a-6c.$$

Equality gives $3a+2b+2c = 27a-6c$, that is $b = 12a-4c$. Hence

$$q = a(1+12x)+c(x^2-4x), \quad a, c \in R.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q147.py` checks both solution families.
