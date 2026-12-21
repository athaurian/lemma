---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 118
question_label: "6.2 Exercise 23"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q118.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 21–24, confirm that the Cauchy–Schwarz inequality holds for the given vectors using the stated inner product.

$p = -1 + 2x + x^2$ and $q = 2 - 4x^2$ using the standard inner product on $P_2$.

## Hint

Use the coefficient vectors in the comparison $|\langle p,q\rangle|^2 \le \|p\|^2\|q\|^2$.

## Solution

$$\langle p,q\rangle = (-1)(2)+2(0)+1(-4) = -6,$$

$$\|p\|^2 = 1+4+1 = 6, \quad \|q\|^2 = 4+0+16 = 20.$$

The inequality holds since $(-6)^2 = 36 \le 120 = 6\cdot 20$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q118.py` recomputes all three quantities.
