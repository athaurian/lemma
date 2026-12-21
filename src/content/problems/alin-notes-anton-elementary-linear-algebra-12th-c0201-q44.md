---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 44
question_label: "14"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q44.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the triangle with the given vertices.

$$A(1, 1), \quad B(2, 2), \quad C(3, -3)$$

## Hint

The area is half the area of the parallelogram spanned by two side vectors, that is $\tfrac{1}{2}|\det[\overrightarrow{AB}\ \overrightarrow{AC}]|$.

## Solution

$\overrightarrow{AB} = (1, 1)$ and $\overrightarrow{AC} = (2, -4)$, so
$$\text{area} = \tfrac{1}{2}|1 \cdot (-4) - 1 \cdot 2| = \tfrac{1}{2}(6) = 3.$$
