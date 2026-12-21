---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 102
question_label: "6.2 Exercise 7"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q102.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–8, determine whether the vectors are orthogonal with respect to the Euclidean inner product.

a. $u = (-1, 3, 2)$, $v = (4, 2, -1)$

b. $u = (-2, -2, -2)$, $v = (1, 1, 1)$

c. $u = (a, b)$, $v = (-b, a)$

## Hint

Vectors are orthogonal exactly when their dot product is zero.

## Solution

a. $u\cdot v = -4+6-2 = 0$. Orthogonal.

b. $u\cdot v = -2-2-2 = -6 \neq 0$. Not orthogonal.

c. $u\cdot v = -ab+ab = 0$. Orthogonal.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q102.py` checks the three dot products.
