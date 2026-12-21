---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 78
question_label: "4.9 Exercise 12"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q78.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 282 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use matrix multiplication to find the image of the vector $(2, -1, 2)$ if it is rotated

(a) $30^{\circ}$ counterclockwise about the positive $x$-axis.
(b) $30^{\circ}$ clockwise about the positive $y$-axis.
(c) $45^{\circ}$ counterclockwise about the positive $y$-axis.
(d) $90^{\circ}$ clockwise about the positive $z$-axis.

## Hint

Counterclockwise looking toward the origin along the positive axis is the positive angle. Use the rotation matrices $R_x, R_y, R_z$ of Table 6.

## Solution

**(a)** $R_x(30^{\circ})\begin{bmatrix} 2 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} 2 \\ -1 - \tfrac{\sqrt{3}}{2} \\ \sqrt{3} - \tfrac{1}{2} \end{bmatrix}$

**(b)** $R_y(-30^{\circ})\begin{bmatrix} 2 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} \sqrt{3} - 1 \\ -1 \\ \sqrt{3} + 1 \end{bmatrix}$

**(c)** $R_y(45^{\circ})\begin{bmatrix} 2 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} 2\sqrt{2} \\ -1 \\ 0 \end{bmatrix}$

**(d)** $R_z(-90^{\circ})\begin{bmatrix} 2 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} -1 \\ -2 \\ 2 \end{bmatrix}$
