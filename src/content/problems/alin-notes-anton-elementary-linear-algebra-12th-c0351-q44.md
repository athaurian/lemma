---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 44
question_label: "6.1 Exercise 1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q44.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 363 / book p. 349)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R^2$ have the weighted Euclidean inner product

$$\langle u, v\rangle = 2u_1v_1 + 3u_2v_2$$

and let $u = (1, 1)$, $v = (3, 2)$, $w = (0, -1)$, and $k = 3$. Compute the stated quantities.

a. $\langle u, v\rangle$

b. $\langle kv, w\rangle$

c. $\langle u+v, w\rangle$

d. $\|v\|$

e. $d(u, v)$

f. $\|u-kv\|$

## Hint

Use $\langle u,v\rangle = 2u_1v_1+3u_2v_2$ and $\|x\| = \sqrt{\langle x,x\rangle}$ throughout.

## Solution

a. $\langle u,v\rangle = 2(1)(3)+3(1)(2) = 6+6 = 12$.

b. $kv = (9, 6)$, so $\langle kv,w\rangle = 2(9)(0)+3(6)(-1) = -18$.

c. $u+v = (4, 3)$, so $\langle u+v,w\rangle = 2(4)(0)+3(3)(-1) = -9$.

d. $\|v\| = \sqrt{2(3)^2+3(2)^2} = \sqrt{18+12} = \sqrt{30}$.

e. $u-v = (-2,-1)$, so $d(u,v) = \|u-v\| = \sqrt{2(4)+3(1)} = \sqrt{11}$.

f. $u-kv = (-8,-5)$, so $\|u-kv\| = \sqrt{2(64)+3(25)} = \sqrt{203}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q44.py` recomputes all six quantities.
