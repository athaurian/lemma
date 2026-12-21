---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 71
question_label: "6.1 Exercise 28"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q71.py"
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

a. $\langle u-v-2w, 4u+v\rangle$

b. $\|2w-v\|$

## Hint

Expand both sides with bilinearity, remembering $\langle x,x\rangle = \|x\|^2$.

## Solution

a. Expanding,

$$\langle u-v-2w, 4u+v\rangle = 4\|u\|^2+\langle u,v\rangle-4\langle v,u\rangle-\|v\|^2-8\langle w,u\rangle-2\langle w,v\rangle.$$

Substituting the given values,

$$4(1)+2-4(2)-4-8(-3)-2(-6) = 4+2-8-4+24+12 = 30.$$

b.

$$\|2w-v\|^2 = 4\|w\|^2-4\langle w,v\rangle+\|v\|^2 = 196+24+4 = 224,$$

so $\|2w-v\| = \sqrt{224} = 4\sqrt{14}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q71.py` recomputes both expressions.
