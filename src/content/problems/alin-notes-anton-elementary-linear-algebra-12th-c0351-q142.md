---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 142
question_label: "6.2 Exercise 47"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $w_1, w_2, \ldots, w_n$ are positive real numbers, and if $u = (u_1, u_2, \ldots, u_n)$ and $v = (v_1, v_2, \ldots, v_n)$ are any two vectors in $R^n$, then

$$|w_1u_1v_1+w_2u_2v_2+\cdots+w_nu_nv_n| \le (w_1u_1^2+\cdots+w_nu_n^2)^{1/2}(w_1v_1^2+\cdots+w_nv_n^2)^{1/2}.$$

## Hint

This is Cauchy–Schwarz for the weighted Euclidean inner product, whose weights are positive.

## Solution

Since all $w_i > 0$, $\langle x,y\rangle = \sum_i w_ix_iy_i$ is an inner product on $R^n$. For it,

$$\langle u,v\rangle = \sum_i w_iu_iv_i, \quad \|u\|^2 = \sum_i w_iu_i^2, \quad \|v\|^2 = \sum_i w_iv_i^2,$$

so the Cauchy–Schwarz inequality $|\langle u,v\rangle| \le \|u\|\,\|v\|$ is exactly the stated inequality.
