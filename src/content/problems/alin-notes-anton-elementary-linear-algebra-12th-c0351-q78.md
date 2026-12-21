---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 78
question_label: "6.1 Exercise 35"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q78.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 35–36, suppose that $u$ and $v$ are vectors in an inner product space. Rewrite the given expression in terms of $\langle u, v\rangle$, $\|u\|^2$, and $\|v\|^2$.

$$\langle 2v-4u, u-3v\rangle$$

## Hint

Expand by additivity, then use $\langle x,x\rangle = \|x\|^2$ and symmetry.

## Solution

$$\langle 2v-4u, u-3v\rangle = 2\langle v,u\rangle - 6\langle v,v\rangle - 4\langle u,u\rangle + 12\langle u,v\rangle$$

$$= 14\langle u,v\rangle - 6\|v\|^2 - 4\|u\|^2.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q78.py` checks the expansion symbolically.
