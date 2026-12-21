---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 99
question_label: "6.2 Exercise 4"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q99.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, find the cosine of the angle between the vectors with respect to the standard inner product on $P_2$.

$$p = x - x^2, \quad q = 7 + 3x + 3x^2$$

## Hint

Compute $\langle p,q\rangle$ and the two norms. Note that the constant coefficient of $p$ is 0.

## Solution

$\langle p,q\rangle = 0(7)+1(3)+(-1)(3) = 0$, so $\cos\theta = 0$: the polynomials are orthogonal.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q99.py` checks the inner product.
