---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 53
question_label: "6.1 Exercise 10"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q53.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–10, compute the standard inner product on $M_{22}$ of the given matrices.

$$U = \begin{bmatrix} 1 & 2 \\ -3 & 5 \end{bmatrix}, \quad V = \begin{bmatrix} 4 & 6 \\ 0 & 8 \end{bmatrix}$$

## Hint

Multiply corresponding entries and add the four products.

## Solution

$$\langle U,V\rangle = 1(4)+2(6)+(-3)(0)+5(8) = 4+12+0+40 = 56.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q53.py` recomputes the inner product.
