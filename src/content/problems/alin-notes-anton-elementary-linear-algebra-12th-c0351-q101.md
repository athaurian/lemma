---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 101
question_label: "6.2 Exercise 6"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q101.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, find the cosine of the angle between $A$ and $B$ with respect to the standard inner product on $M_{22}$.

$$A = \begin{bmatrix} 2 & 4 \\ -1 & 3 \end{bmatrix}, \quad B = \begin{bmatrix} -3 & 1 \\ 4 & 2 \end{bmatrix}$$

## Hint

Multiply corresponding entries and add.

## Solution

$\langle A,B\rangle = -6+4-4+6 = 0$, so $\cos\theta = 0$: the matrices are orthogonal with respect to the standard inner product.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q101.py` checks the inner product.
