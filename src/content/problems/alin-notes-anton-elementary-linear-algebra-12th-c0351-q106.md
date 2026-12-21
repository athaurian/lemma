---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 106
question_label: "6.2 Exercise 11"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q106.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–12, show that the matrices are orthogonal with respect to the standard inner product on $M_{22}$.

$$U = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix}, \quad V = \begin{bmatrix} -3 & 0 \\ 0 & 2 \end{bmatrix}$$

## Hint

The standard inner product is the dot product of the four entries.

## Solution

$$\langle U,V\rangle = 2(-3)+1(0)+(-1)(0)+3(2) = -6+6 = 0,$$

so $U$ and $V$ are orthogonal.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q106.py` checks the inner product.
