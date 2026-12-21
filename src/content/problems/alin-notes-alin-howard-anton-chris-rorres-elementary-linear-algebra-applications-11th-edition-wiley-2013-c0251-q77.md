---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 77
question_label: "4.9 Exercise 11"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q77.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 282 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use matrix multiplication to find the image of the vector $(2, -1, 2)$ if it is rotated

(a) $30^{\circ}$ clockwise about the positive $x$-axis.
(b) $30^{\circ}$ counterclockwise about the positive $y$-axis.
(c) $45^{\circ}$ clockwise about the positive $y$-axis.
(d) $90^{\circ}$ counterclockwise about the positive $z$-axis.

## Hint

A positive angle is counterclockwise looking toward the origin along the positive axis, so clockwise means a negative angle. Use the coordinate-axis rotation matrices of Table 6.

## Solution

The rotation matrices are

$$R_x(\theta) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta \\ 0 & \sin\theta & \cos\theta \end{bmatrix}, \quad R_y(\theta) = \begin{bmatrix} \cos\theta & 0 & \sin\theta \\ 0 & 1 & 0 \\ -\sin\theta & 0 & \cos\theta \end{bmatrix}, \quad R_z(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

**(a)** $R_x(-30^{\circ})\begin{bmatrix} 2 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 - \tfrac{\sqrt{3}}{2} \\ \tfrac{1}{2} + \sqrt{3} \end{bmatrix}$

**(b)** $R_y(30^{\circ})\begin{bmatrix} 2 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} \sqrt{3} + 1 \\ -1 \\ \sqrt{3} - 1 \end{bmatrix}$

**(c)** $R_y(-45^{\circ})\begin{bmatrix} 2 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} 0 \\ -1 \\ 2\sqrt{2} \end{bmatrix}$

**(d)** $R_z(90^{\circ})\begin{bmatrix} 2 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \\ 2 \end{bmatrix}$
