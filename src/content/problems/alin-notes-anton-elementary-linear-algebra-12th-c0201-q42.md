---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 42
question_label: "12"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q42.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the parallelogram with the given vertices.

$$P_1(3, 2), \quad P_2(5, 4), \quad P_3(9, 4), \quad P_4(7, 2)$$

## Hint

The area is the absolute value of the 2 by 2 determinant of the vectors along two adjacent sides, for example $\overrightarrow{P_1P_2}$ and $\overrightarrow{P_1P_4}$.

## Solution

Adjacent sides are $P_2 - P_1 = (2, 2)$ and $P_4 - P_1 = (4, 0)$. The area is
$$\left|\det \begin{bmatrix} 2 & 2 \\ 4 & 0 \end{bmatrix}\right| = |2 \cdot 0 - 2 \cdot 4| = 8.$$
