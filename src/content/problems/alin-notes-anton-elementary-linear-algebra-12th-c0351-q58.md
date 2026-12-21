---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 58
question_label: "6.1 Exercise 15"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q58.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–16, a sequence of sample points is given. Use the evaluation inner product on $P_3$ at those sample points to find $\langle p, q\rangle$ for the polynomials

$$p = x + x^3 \quad \text{and} \quad q = 1 + x^2.$$

$$x_0 = -2,\ x_1 = -1,\ x_2 = 0,\ x_3 = 1$$

## Hint

The evaluation inner product is $\langle p,q\rangle = p(x_0)q(x_0)+\cdots+p(x_3)q(x_3)$.

## Solution

Evaluate both polynomials at the four sample points:

| $x$ | $-2$ | $-1$ | $0$ | $1$ |
| --- | --- | --- | --- | --- |
| $p(x)$ | $-10$ | $-2$ | $0$ | $2$ |
| $q(x)$ | $5$ | $2$ | $1$ | $2$ |

Hence $\langle p,q\rangle = (-10)(5)+(-2)(2)+0(1)+2(2) = -50-4+0+4 = -50$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q58.py` recomputes the sum.
