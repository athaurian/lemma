---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 52
question_label: "6.1 Exercise 9"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q52.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 363 / book p. 349)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–10, compute the standard inner product on $M_{22}$ of the given matrices.

$$U = \begin{bmatrix} 3 & -2 \\ 4 & 8 \end{bmatrix}, \quad V = \begin{bmatrix} -1 & 3 \\ 1 & 1 \end{bmatrix}$$

## Hint

The standard inner product on $M_{22}$ is the dot product of the entries, $\langle U,V\rangle = \operatorname{tr}(U^TV)$.

## Solution

$$\langle U,V\rangle = 3(-1)+(-2)(3)+4(1)+8(1) = -3-6+4+8 = 3.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q52.py` recomputes the inner product.
