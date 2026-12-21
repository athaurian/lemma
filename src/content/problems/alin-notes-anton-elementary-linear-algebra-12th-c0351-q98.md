---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 98
question_label: "6.2 Exercise 3"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q98.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, find the cosine of the angle between the vectors with respect to the standard inner product on $P_2$.

$$p = -1 + 5x + 2x^2, \quad q = 2 + 4x - 9x^2$$

## Hint

The angle formula uses the coefficient vectors, $\cos\theta = \frac{\langle p,q\rangle}{\|p\|\,\|q\|}$.

## Solution

$\langle p,q\rangle = (-1)(2)+5(4)+2(-9) = -2+20-18 = 0$, so $\cos\theta = 0$: the polynomials are orthogonal.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q98.py` checks the inner product.
