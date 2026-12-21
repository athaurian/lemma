---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 46
question_label: "16"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q46.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the triangle in 3-space that has the given vertices.

$$P(1, -1, 2), \quad Q(0, 3, 4), \quad R(6, 1, 8)$$

## Hint

The area is $\tfrac{1}{2}\|\overrightarrow{PQ} \times \overrightarrow{PR}\|$.

## Solution

$\overrightarrow{PQ} = (-1, 4, 2)$ and $\overrightarrow{PR} = (5, 2, 6)$. Their cross product is
$$(4 \cdot 6 - 2 \cdot 2,\ 2 \cdot 5 - (-1) \cdot 6,\ (-1) \cdot 2 - 4 \cdot 5) = (20, 16, -22),$$
with norm $\sqrt{400 + 256 + 484} = \sqrt{1140} = 2\sqrt{285}$. The area is $\sqrt{285}$.
