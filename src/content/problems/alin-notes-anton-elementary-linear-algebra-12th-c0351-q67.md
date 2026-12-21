---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 67
question_label: "6.1 Exercise 24"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q67.py"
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

$$x_0 = -1,\ x_1 = 0,\ x_2 = 1,\ x_3 = 2$$

## Hint

Evaluate at the four points, square, and sum.

## Solution

The values are $p(-1,0,1,2) = (-2,0,2,10)$ and $q(-1,0,1,2) = (2,1,2,5)$. Hence

$$\|p\| = \sqrt{4+0+4+100} = \sqrt{108} = 6\sqrt3.$$

The differences are $(-4,-1,0,5)$, so

$$d(p,q) = \sqrt{16+1+0+25} = \sqrt{42}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q67.py` recomputes both values.
