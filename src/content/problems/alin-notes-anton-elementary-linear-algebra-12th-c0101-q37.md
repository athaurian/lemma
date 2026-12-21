---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q37.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

Use matrix multiplication to find the image of the vector $(3, -4)$ when it is rotated about the origin through an angle of

(a) $\theta = 30^{\circ}$. (b) $\theta = -60^{\circ}$. (c) $\theta = 45^{\circ}$. (d) $\theta = 90^{\circ}$.

## Hint

A rotation through $\theta$ has standard matrix $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$.

## Solution

(a) $R_{30^{\circ}} = \begin{bmatrix} \frac{\sqrt{3}}{2} & -\frac{1}{2} \\ \frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix}$, so
$$R_{30^{\circ}}\begin{bmatrix} 3 \\ -4 \end{bmatrix} = \begin{bmatrix} \frac{3\sqrt{3}}{2} + 2 \\ \frac{3}{2} - 2\sqrt{3} \end{bmatrix} = \begin{bmatrix} \frac{3\sqrt{3} + 4}{2} \\ \frac{3 - 4\sqrt{3}}{2} \end{bmatrix} \approx \begin{bmatrix} 4.60 \\ -1.96 \end{bmatrix}.$$

(b) $R_{-60^{\circ}} = \begin{bmatrix} \frac{1}{2} & \frac{\sqrt{3}}{2} \\ -\frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix}$, so
$$R_{-60^{\circ}}\begin{bmatrix} 3 \\ -4 \end{bmatrix} = \begin{bmatrix} \frac{3}{2} - 2\sqrt{3} \\ -\frac{3\sqrt{3}}{2} - 2 \end{bmatrix} \approx \begin{bmatrix} -1.96 \\ -4.60 \end{bmatrix}.$$

(c) $R_{45^{\circ}} = \begin{bmatrix} \frac{\sqrt{2}}{2} & -\frac{\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} \end{bmatrix}$, so
$$R_{45^{\circ}}\begin{bmatrix} 3 \\ -4 \end{bmatrix} = \begin{bmatrix} \frac{7\sqrt{2}}{2} \\ -\frac{\sqrt{2}}{2} \end{bmatrix} \approx \begin{bmatrix} 4.95 \\ -0.71 \end{bmatrix}.$$

(d) $R_{90^{\circ}} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, so
$$R_{90^{\circ}}\begin{bmatrix} 3 \\ -4 \end{bmatrix} = \begin{bmatrix} 4 \\ 3 \end{bmatrix}.$$
