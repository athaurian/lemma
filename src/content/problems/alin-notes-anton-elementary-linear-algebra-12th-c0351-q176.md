---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 176
question_label: "6.3 Exercise 26"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q176.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, the vectors $v_1$, $v_2$, and $v_3$ are orthonormal with respect to the Euclidean inner product on $R^4$. Find the orthogonal projection of $b = (1, 2, 0, -1)$ onto the subspace $W$ spanned by these vectors.

$$v_1 = \left(\tfrac12, \tfrac12, \tfrac12, \tfrac12\right), \quad v_2 = \left(\tfrac12, \tfrac12, -\tfrac12, -\tfrac12\right), \quad v_3 = \left(\tfrac12, -\tfrac12, \tfrac12, -\tfrac12\right)$$

## Hint

Use $\operatorname{proj}_W b = \sum_i \langle b,v_i\rangle v_i$.

## Solution

$$\langle b,v_1\rangle = \tfrac12(1+2+0-1) = 1, \quad \langle b,v_2\rangle = \tfrac12(1+2+0+1) = 2, \quad \langle b,v_3\rangle = \tfrac12(1-2+0+1) = 0.$$

Thus

$$\operatorname{proj}_W b = v_1+2v_2 = \left(\tfrac32,\tfrac32,-\tfrac12,-\tfrac12\right).$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q176.py` checks the projection.
