---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 45
question_label: "15"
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

Find the area of the triangle in 3-space that has the given vertices.

$$P_1(2, 6, -1), \quad P_2(1, 1, 1), \quad P_3(4, 6, 2)$$

## Hint

The area is $\tfrac{1}{2}\|\overrightarrow{P_1P_2} \times \overrightarrow{P_1P_3}\|$.

## Solution

$\overrightarrow{P_1P_2} = (-1, -5, 2)$ and $\overrightarrow{P_1P_3} = (2, 0, 3)$. Their cross product is
$$(-5 \cdot 3 - 2 \cdot 0,\ 2 \cdot 2 - (-1) \cdot 3,\ (-1) \cdot 0 - (-5) \cdot 2) = (-15, 7, 10),$$
with norm $\sqrt{225 + 49 + 100} = \sqrt{374}$. The area is $\tfrac{1}{2}\sqrt{374}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $\tfrac{\sqrt{374}}{2}$
