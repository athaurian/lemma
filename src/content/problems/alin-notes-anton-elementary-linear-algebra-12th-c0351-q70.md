---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 70
question_label: "6.1 Exercise 27"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q70.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 27–28, suppose that $u$, $v$, and $w$ are vectors in an inner product space such that

$$\langle u, v\rangle = 2, \quad \langle v, w\rangle = -6, \quad \langle u, w\rangle = -3$$
$$\|u\| = 1, \quad \|v\| = 2, \quad \|w\| = 7.$$

Evaluate the given expression.

a. $\langle 2v-w, 3u+2w\rangle$

b. $\|u+v\|$

## Hint

Use bilinearity to expand, and use $\|u+v\|^2 = \|u\|^2+2\langle u,v\rangle+\|v\|^2$.

## Solution

a. Expanding,

$$\langle 2v-w, 3u+2w\rangle = 6\langle v,u\rangle+4\langle v,w\rangle-3\langle w,u\rangle-2\langle w,w\rangle.$$

With $\langle v,u\rangle = 2$, $\langle v,w\rangle = -6$, $\langle w,u\rangle = -3$, and $\langle w,w\rangle = 49$:

$$6(2)+4(-6)-3(-3)-2(49) = 12-24+9-98 = -101.$$

b.

$$\|u+v\|^2 = \|u\|^2+2\langle u,v\rangle+\|v\|^2 = 1+4+4 = 9,$$

so $\|u+v\| = 3$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q70.py` recomputes both expressions.
