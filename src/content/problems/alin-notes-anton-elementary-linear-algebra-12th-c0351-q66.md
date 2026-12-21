---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 66
question_label: "6.1 Exercise 23"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q66.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 23–24, let

$$p = x + x^3 \quad \text{and} \quad q = 1 + x^2.$$

Find $\|p\|$ and $d(p, q)$ relative to the evaluation inner product on $P_3$ at the stated sample points.

$$x_0 = -2,\ x_1 = -1,\ x_2 = 0,\ x_3 = 1$$

## Hint

Under the evaluation inner product, $\|p\|^2 = \sum_i p(x_i)^2$ and $d(p,q)^2 = \sum_i (p(x_i)-q(x_i))^2$.

## Solution

The values are $p(-2,-1,0,1) = (-10,-2,0,2)$ and $q(-2,-1,0,1) = (5,2,1,2)$. Hence

$$\|p\| = \sqrt{100+4+0+4} = \sqrt{108} = 6\sqrt3.$$

The differences $p(x_i)-q(x_i)$ are $(-15,-4,-1,0)$, so

$$d(p,q) = \sqrt{225+16+1+0} = \sqrt{242} = 11\sqrt2.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q66.py` recomputes both values.
