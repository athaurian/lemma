---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q187.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 35-36, find the standard matrix for the reflection of $R^2$ about the stated line, and then use that matrix to find the reflection of the given point about that line.

35. The reflection of $(3, 4)$ about the line that makes an angle of $\pi/3$ ($= 60^\circ$) with the positive $x$-axis.

## Hint

The reflection about the line through the origin at angle $\theta$ is $H_\theta = \begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}$.

## Solution

With $\theta = \pi/3$, $2\theta = 2\pi/3$, so

$$H_{\pi/3} = \begin{bmatrix} \cos\frac{2\pi}{3} & \sin\frac{2\pi}{3} \\ \sin\frac{2\pi}{3} & -\cos\frac{2\pi}{3} \end{bmatrix} = \begin{bmatrix} -\frac{1}{2} & \frac{\sqrt{3}}{2} \\ \frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix}.$$

Reflecting $(3, 4)$:

$$H_{\pi/3}\begin{bmatrix} 3 \\ 4 \end{bmatrix} = \begin{bmatrix} -\frac{3}{2} + 2\sqrt{3} \\ \frac{3\sqrt{3}}{2} + 2 \end{bmatrix} \approx \begin{bmatrix} 1.96 \\ 4.60 \end{bmatrix}.$$
