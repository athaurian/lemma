---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 103
question_label: "6.2 Exercise 8"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q103.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–8, determine whether the vectors are orthogonal with respect to the Euclidean inner product.

a. $u = (u_1, u_2, u_3)$, $v = (0, 0, 0)$

b. $u = (-4, 6, -10, 1)$, $v = (2, 1, -2, 9)$

c. $u = (a, b, c)$, $v = (-c, 0, a)$

## Hint

Compute each dot product, treating $a$, $b$, $c$ as variables in part (c).

## Solution

a. $u\cdot v = 0$ for every $u$. Orthogonal.

b. $u\cdot v = -8+6+20+9 = 27 \neq 0$. Not orthogonal.

c. $u\cdot v = -ac+0+ac = 0$. Orthogonal.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q103.py` checks the three dot products.
