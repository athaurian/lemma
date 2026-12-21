---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 136
question_label: "6.2 Exercise 41"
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

Let $V$ be an inner product space. Prove that if $w$ is orthogonal to each of the vectors $u_1, u_2, \ldots, u_r$, then it is orthogonal to every vector in $\operatorname{span}\{u_1, u_2, \ldots, u_r\}$.

## Hint

Write a general vector of the span as a linear combination and use linearity.

## Solution

Let $v = k_1u_1+\cdots+k_ru_r$. Then by linearity in the second argument,

$$\langle w,v\rangle = \sum_{i=1}^r k_i\langle w,u_i\rangle = \sum_{i=1}^r k_i\cdot 0 = 0.$$

Hence $w$ is orthogonal to every vector of the span.
