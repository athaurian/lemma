---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 117
question_label: "6.2 Exercise 22"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q117.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 21–24, confirm that the Cauchy–Schwarz inequality holds for the given vectors using the stated inner product.

$$U = \begin{bmatrix} -1 & 2 \\ 6 & 1 \end{bmatrix} \quad \text{and} \quad V = \begin{bmatrix} 1 & 0 \\ 3 & 3 \end{bmatrix}$$

using the standard inner product on $M_{22}$.

## Hint

Compute the entrywise dot products and compare $|\langle U,V\rangle|^2$ with $\|U\|^2\|V\|^2$.

## Solution

$$\langle U,V\rangle = -1+0+18+3 = 20,$$

$$\|U\|^2 = 1+4+36+1 = 42, \quad \|V\|^2 = 1+0+9+9 = 19.$$

The inequality holds since $20^2 = 400 \le 798 = 42\cdot 19$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q117.py` recomputes all three quantities.
