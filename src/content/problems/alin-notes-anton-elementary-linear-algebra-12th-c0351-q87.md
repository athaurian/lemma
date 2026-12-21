---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 87
question_label: "6.1 Exercise 44"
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

$$\langle u, v\rangle = \tfrac{1}{4}\|u+v\|^2 - \tfrac{1}{4}\|u-v\|^2.$$

## Hint

Expand both squared norms with bilinearity.

## Solution

$$\|u+v\|^2 = \langle u+v,u+v\rangle = \|u\|^2+2\langle u,v\rangle+\|v\|^2,$$

$$\|u-v\|^2 = \langle u-v,u-v\rangle = \|u\|^2-2\langle u,v\rangle+\|v\|^2.$$

Subtracting the second from the first gives

$$\|u+v\|^2-\|u-v\|^2 = 4\langle u,v\rangle,$$

which is the claimed identity after dividing by 4. (In a real space this is the polarization identity.)
