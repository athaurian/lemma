---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 139
question_label: "6.2 Exercise 44"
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

Prove the following generalization of Theorem 6.2.3: If $v_1, v_2, \ldots, v_r$ are pairwise orthogonal vectors in an inner product space $V$, then

$$\|v_1+v_2+\cdots+v_r\|^2 = \|v_1\|^2+\|v_2\|^2+\cdots+\|v_r\|^2.$$

## Hint

Expand $\langle v_1+\cdots+v_r, v_1+\cdots+v_r\rangle$ and use that cross terms vanish.

## Solution

By bilinearity,

$$\left\|\sum_{i=1}^r v_i\right\|^2 = \sum_{i=1}^r \langle v_i,v_i\rangle + 2\sum_{1\le i<j\le r}\langle v_i,v_j\rangle.$$

Pairwise orthogonality makes every cross term $\langle v_i,v_j\rangle$ zero, so

$$\left\|\sum_{i=1}^r v_i\right\|^2 = \sum_{i=1}^r \|v_i\|^2.$$
