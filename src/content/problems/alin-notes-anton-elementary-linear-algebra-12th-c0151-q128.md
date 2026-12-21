---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q128.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 185 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

14. Suppose that a vector $\mathbf{a}$ in the $xy$-plane points in a direction that is $47^\circ$ counterclockwise from the positive $x$-axis, and a vector $\mathbf{b}$ in that plane points in a direction that is $43^\circ$ clockwise from the positive $x$-axis. What can you say about the value of $\mathbf{a} \cdot \mathbf{b}$?

## Hint

Add the two angles to find the angle between the vectors.

## Solution

The direction of $\mathbf{b}$ is $-43^\circ$ measured counterclockwise, so the angle between $\mathbf{a}$ and $\mathbf{b}$ is $47^\circ + 43^\circ = 90^\circ$. Therefore

$$\mathbf{a}\cdot\mathbf{b} = \|\mathbf{a}\|\|\mathbf{b}\|\cos 90^\circ = 0.$$

The two vectors are orthogonal.
