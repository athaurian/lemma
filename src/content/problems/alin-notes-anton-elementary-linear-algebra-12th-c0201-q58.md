---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 58
question_label: "28"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q58.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 213)"
rubric_files: []
has_diagram: false
---

## Problem

Use the cross product to find the sine of the angle between the vectors $\mathbf{u} = (2, 3, -6)$ and $\mathbf{v} = (2, 3, 6)$.

## Hint

Use $\|\mathbf{u} \times \mathbf{v}\| = \|\mathbf{u}\|\|\mathbf{v}\|\sin\theta$.

## Solution

$$\mathbf{u} \times \mathbf{v} = (3 \cdot 6 - (-6) \cdot 3,\ (-6) \cdot 2 - 2 \cdot 6,\ 2 \cdot 3 - 3 \cdot 2) = (36, -24, 0),$$
so $\|\mathbf{u} \times \mathbf{v}\| = \sqrt{1296 + 576} = \sqrt{1872} = 12\sqrt{13}$. Also $\|\mathbf{u}\| = \|\mathbf{v}\| = 7$, hence
$$\sin \theta = \frac{12\sqrt{13}}{49}.$$
