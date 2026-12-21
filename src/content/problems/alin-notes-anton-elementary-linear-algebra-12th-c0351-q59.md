---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 59
question_label: "6.1 Exercise 16"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q59.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–16, a sequence of sample points is given. Use the evaluation inner product on $P_3$ at those sample points to find $\langle p, q\rangle$ for the polynomials

$$p = x + x^3 \quad \text{and} \quad q = 1 + x^2.$$

$$x_0 = -1,\ x_1 = 0,\ x_2 = 1,\ x_3 = 2$$

## Hint

Evaluate $p$ and $q$ at each sample point, multiply, and add the four results.

## Solution

| $x$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- |
| $p(x)$ | $-2$ | $0$ | $2$ | $10$ |
| $q(x)$ | $2$ | $1$ | $2$ | $5$ |

Hence $\langle p,q\rangle = (-2)(2)+0(1)+2(2)+10(5) = -4+0+4+50 = 50$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q59.py` recomputes the sum.
