---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 88
question_label: "6.1 Exercise 45"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 365 / book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that the following identity holds for vectors in any inner product space:

$$\|u+v\|^2 + \|u-v\|^2 = 2\|u\|^2 + 2\|v\|^2.$$

## Hint

Expand both squared norms and add.

## Solution

$$\|u+v\|^2 = \|u\|^2+2\langle u,v\rangle+\|v\|^2, \qquad \|u-v\|^2 = \|u\|^2-2\langle u,v\rangle+\|v\|^2.$$

Adding the two equations,

$$\|u+v\|^2+\|u-v\|^2 = 2\|u\|^2+2\|v\|^2.$$

This is the parallelogram identity: the sum of the squared lengths of the diagonals of the parallelogram spanned by $u$ and $v$ equals the sum of the squared lengths of its four sides.
