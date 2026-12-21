---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 79
question_label: "T1"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q79.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

As stated in Exercise 23, the distance $d$ in 3-space from a point $P$ to the line $L$ through points $A$ and $B$ is given by the formula
$$d = \frac{\|\overrightarrow{AP} \times \overrightarrow{AB}\|}{\|\overrightarrow{AB}\|}$$
Find the distance between the point $P(1, 3, 1)$ and the line through the points $A(2, -3, 4)$ and $B(4, 7, -2)$.

## Hint

Compute $\overrightarrow{AP}$ and $\overrightarrow{AB}$, then their cross product.

## Solution

$\overrightarrow{AP} = (-1, 6, -3)$ and $\overrightarrow{AB} = (2, 10, -6)$. Then
$$\overrightarrow{AP} \times \overrightarrow{AB} = (6 \cdot (-6) - (-3) \cdot 10,\ (-3) \cdot 2 - (-1)(-6),\ (-1) \cdot 10 - 6 \cdot 2) = (-6, -12, -22),$$
with norm $\sqrt{36 + 144 + 484} = \sqrt{664} = 2\sqrt{166}$, and $\|\overrightarrow{AB}\| = \sqrt{4 + 100 + 36} = \sqrt{140} = 2\sqrt{35}$. Hence
$$d = \frac{2\sqrt{166}}{2\sqrt{35}} = \sqrt{\frac{166}{35}} = \frac{\sqrt{5810}}{35}.$$
