---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 45
question_label: "6.1 Exercise 2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q45.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 363 / book p. 349)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Follow the directions of Exercise 1 using the weighted Euclidean inner product

$$\langle u, v\rangle = \tfrac{1}{2}u_1v_1 + 5u_2v_2$$

with $u = (1, 1)$, $v = (3, 2)$, $w = (0, -1)$, and $k = 3$.

## Hint

Same vectors as Exercise 1, but the weights are now $1/2$ and $5$.

## Solution

a. $\langle u,v\rangle = \tfrac12(1)(3)+5(1)(2) = \tfrac32+10 = \tfrac{23}{2}$.

b. $kv = (9,6)$, so $\langle kv,w\rangle = \tfrac12(9)(0)+5(6)(-1) = -30$.

c. $u+v = (4,3)$, so $\langle u+v,w\rangle = \tfrac12(4)(0)+5(3)(-1) = -15$.

d. $\|v\| = \sqrt{\tfrac12(9)+5(4)} = \sqrt{49/2} = \tfrac{7}{\sqrt2}$.

e. $u-v = (-2,-1)$, so $d(u,v) = \sqrt{\tfrac12(4)+5(1)} = \sqrt{7}$.

f. $u-kv = (-8,-5)$, so $\|u-kv\| = \sqrt{\tfrac12(64)+5(25)} = \sqrt{157}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q45.py` recomputes all six quantities.
