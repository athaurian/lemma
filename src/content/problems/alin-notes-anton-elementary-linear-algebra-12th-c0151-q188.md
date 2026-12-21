---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q188.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 35-36, find the standard matrix for the reflection of $R^2$ about the stated line, and then use that matrix to find the reflection of the given point about that line.

36. The reflection of $(1, 2)$ about the line that makes an angle of $\pi/4$ ($= 45^\circ$) with the positive $x$-axis.

## Hint

The reflection about the line through the origin at angle $\theta$ is $H_\theta = \begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}$.

## Solution

With $\theta = \pi/4$, $2\theta = \pi/2$, so

$$H_{\pi/4} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$

Reflecting $(1, 2)$ just swaps the coordinates: $H_{\pi/4}(1, 2) = (2, 1)$. This is consistent with the line $y = x$.
