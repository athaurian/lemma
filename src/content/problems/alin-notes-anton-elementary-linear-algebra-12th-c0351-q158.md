---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q158"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 158
question_label: "6.3 Exercise 8"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q158.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Theorem 6.3.2(b) to express the vector $u = (3, -7, 4)$ as a linear combination of the vectors $v_1$, $v_2$, and $v_3$ in Exercise 7.

## Hint

The basis is orthonormal, so each coefficient is an inner product with a basis vector.

## Solution

With $v_1 = (-3/5,4/5,0)$, $v_2 = (4/5,3/5,0)$, $v_3 = (0,0,1)$:

$$\langle u,v_1\rangle = -\tfrac95-\tfrac{28}{5} = -\tfrac{37}{5}, \quad \langle u,v_2\rangle = \tfrac{12}{5}-\tfrac{21}{5} = -\tfrac95, \quad \langle u,v_3\rangle = 4.$$

Hence

$$u = -\tfrac{37}{5}v_1 - \tfrac95v_2 + 4v_3.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q158.py` checks the reconstruction.
