---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q127.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 184 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

13. Suppose that a vector $\mathbf{a}$ in the $xy$-plane has a length of 9 units and points in a direction that is $120^\circ$ counterclockwise from the positive $x$-axis, and a vector $\mathbf{b}$ in that plane has a length of 5 units and points in the positive $y$-direction. Find $\mathbf{a} \cdot \mathbf{b}$.

## Hint

Write both vectors in components, or use $\mathbf{a}\cdot\mathbf{b} = \|\mathbf{a}\|\|\mathbf{b}\|\cos\theta$ with the angle between them.

## Solution

The angle between $\mathbf{a}$ ($120^\circ$ from the positive $x$-axis) and $\mathbf{b}$ ($90^\circ$ from the positive $x$-axis) is $30^\circ$. Hence

$$\mathbf{a}\cdot\mathbf{b} = \|\mathbf{a}\|\|\mathbf{b}\|\cos 30^\circ = 9 \cdot 5 \cdot \frac{\sqrt{3}}{2} = \frac{45\sqrt{3}}{2}.$$

In components, $\mathbf{a} = 9\left(-\frac{1}{2}, \frac{\sqrt{3}}{2}\right) = \left(-\frac{9}{2}, \frac{9\sqrt{3}}{2}\right)$ and $\mathbf{b} = (0, 5)$, which gives the same product.
