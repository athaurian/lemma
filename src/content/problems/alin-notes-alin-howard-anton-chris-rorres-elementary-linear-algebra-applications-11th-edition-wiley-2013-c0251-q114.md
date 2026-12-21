---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 114
question_label: "4.10 Exercise 8"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q114.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 291 / book p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the standard matrix for the stated composition in $\mathbb{R}^2$.

(a) A rotation about the origin of $60^{\circ}$, followed by an orthogonal projection onto the $x$-axis, followed by a reflection about the line $y = x$.

(b) A dilation with factor $k = 2$, followed by a rotation about the origin of $45^{\circ}$, followed by a reflection about the $y$-axis.

(c) A rotation about the origin of $15^{\circ}$, followed by a rotation about the origin of $105^{\circ}$, followed by a rotation about the origin of $60^{\circ}$.

## Hint

Multiply the standard matrices in the reverse of the listed order.

## Solution

**(a)**

$$\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} \tfrac{1}{2} & -\tfrac{\sqrt{3}}{2} \\ \tfrac{\sqrt{3}}{2} & \tfrac{1}{2} \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ \tfrac{1}{2} & -\tfrac{\sqrt{3}}{2} \end{bmatrix}$$

**(b)**

$$\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} \tfrac{\sqrt{2}}{2} & -\tfrac{\sqrt{2}}{2} \\ \tfrac{\sqrt{2}}{2} & \tfrac{\sqrt{2}}{2} \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} -\sqrt{2} & \sqrt{2} \\ \sqrt{2} & \sqrt{2} \end{bmatrix}$$

**(c)** The rotations add: $15^{\circ} + 105^{\circ} + 60^{\circ} = 180^{\circ}$, so the composition is a rotation by $180^{\circ}$:

$$\begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$$
