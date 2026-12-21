---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 116
question_label: "6.2 Exercise 21"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q116.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 21–24, confirm that the Cauchy–Schwarz inequality holds for the given vectors using the stated inner product.

$u = (1, 0, 3)$, $v = (2, 1, -1)$ using the weighted Euclidean inner product $\langle u, v\rangle = 2u_1v_1 + 3u_2v_2 + u_3v_3$ in $R^3$.

## Hint

Compute $|\langle u,v\rangle|$, $\|u\|$, and $\|v\|$, then compare $|\langle u,v\rangle|^2$ with $\|u\|^2\|v\|^2$.

## Solution

$$\langle u,v\rangle = 2(2)+0+1(3)(-1) = 4-3 = 1.$$

$$\|u\|^2 = 2+0+9 = 11, \quad \|v\|^2 = 8+3+1 = 12.$$

The Cauchy–Schwarz inequality $|\langle u,v\rangle| \le \|u\|\,\|v\|$ holds since

$$1^2 = 1 \le 132 = 11\cdot 12.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q116.py` recomputes all three quantities.
