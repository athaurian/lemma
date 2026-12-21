---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q189.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 37-38, find the standard matrix for the orthogonal projection of $R^2$ onto the stated line, and then use that matrix to find the orthogonal projection of the given point onto that line.

37. The orthogonal projection of $(3, 4)$ onto the line that makes an angle of $\pi/3$ ($= 60^\circ$) with the positive $x$-axis.

## Hint

The projection onto the line at angle $\theta$ is $P_\theta = \begin{bmatrix} \cos^2\theta & \sin\theta\cos\theta \\ \sin\theta\cos\theta & \sin^2\theta \end{bmatrix}$.

## Solution

With $\theta = \pi/3$, $\cos\theta = \frac{1}{2}$ and $\sin\theta = \frac{\sqrt{3}}{2}$, so

$$P_{\pi/3} = \begin{bmatrix} \frac{1}{4} & \frac{\sqrt{3}}{4} \\ \frac{\sqrt{3}}{4} & \frac{3}{4} \end{bmatrix}.$$

Projecting $(3, 4)$:

$$P_{\pi/3}\begin{bmatrix} 3 \\ 4 \end{bmatrix} = \begin{bmatrix} \frac{3}{4} + \sqrt{3} \\ \frac{3\sqrt{3}}{4} + 3 \end{bmatrix} \approx \begin{bmatrix} 2.48 \\ 4.30 \end{bmatrix}.$$
