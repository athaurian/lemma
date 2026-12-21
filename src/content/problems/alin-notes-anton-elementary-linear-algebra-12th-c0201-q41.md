---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 41
question_label: "11"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

Find the area of the parallelogram with the given vertices.

$$P_1(1, 2), \quad P_2(4, 4), \quad P_3(7, 5), \quad P_4(4, 3)$$

## Hint

The area is the absolute value of the 2 by 2 determinant of the vectors along two adjacent sides, for example $\overrightarrow{P_1P_2}$ and $\overrightarrow{P_1P_4}$.

## Solution

Adjacent sides are $P_2 - P_1 = (3, 2)$ and $P_4 - P_1 = (3, 1)$. The area is
$$\left|\det \begin{bmatrix} 3 & 2 \\ 3 & 1 \end{bmatrix}\right| = |3 \cdot 1 - 2 \cdot 3| = 3.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $3$
