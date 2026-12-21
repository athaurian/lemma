---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 113
question_label: "4.10 Exercise 7"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q113.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 291 / book p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the standard matrix for the stated composition in $\mathbb{R}^2$.

(a) A rotation of $90^{\circ}$, followed by a reflection about the line $y = x$.

(b) An orthogonal projection onto the $y$-axis, followed by a contraction with factor $k = \tfrac{1}{2}$.

(c) A reflection about the $x$-axis, followed by a dilation with factor $k = 3$, followed by a rotation about the origin of $60^{\circ}$.

## Hint

"A followed by B" has standard matrix $BA$: multiply the matrices in the reverse of the listed order.

## Solution

**(a)** Reflection about $y = x$ after rotation by $90^{\circ}$:

$$\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$

**(b)** Contraction after projection onto the $y$-axis:

$$\tfrac{1}{2}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & \tfrac{1}{2} \end{bmatrix}.$$

**(c)** Rotation by $60^{\circ}$ after dilation by 3 after reflection about the $x$-axis:

$$\begin{bmatrix} \tfrac{1}{2} & -\tfrac{\sqrt{3}}{2} \\ \tfrac{\sqrt{3}}{2} & \tfrac{1}{2} \end{bmatrix}\begin{bmatrix} 3 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} \tfrac{3}{2} & \tfrac{3\sqrt{3}}{2} \\ \tfrac{3\sqrt{3}}{2} & -\tfrac{3}{2} \end{bmatrix}.$$
