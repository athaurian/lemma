---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 116
question_label: "4.10 Exercise 10"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q116.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 292 / book p. 278)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the standard matrix for the stated composition in $\mathbb{R}^3$.

(a) A rotation of $30^{\circ}$ about the $x$-axis, followed by a rotation of $30^{\circ}$ about the $z$-axis, followed by a contraction with factor $k = \tfrac{1}{4}$.

(b) A reflection about the $xy$-plane, followed by a reflection about the $xz$-plane, followed by an orthogonal projection onto the $yz$-plane.

(c) A rotation of $270^{\circ}$ about the $x$-axis, followed by a rotation of $90^{\circ}$ about the $y$-axis, followed by a rotation of $180^{\circ}$ about the $z$-axis.

## Hint

Multiply the standard matrices in the reverse of the listed order, and simplify each entry with the exact trigonometric values.

## Solution

**(a)**

$$\tfrac{1}{4}\begin{bmatrix} \tfrac{\sqrt{3}}{2} & -\tfrac{1}{2} & 0 \\ \tfrac{1}{2} & \tfrac{\sqrt{3}}{2} & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0 \\ 0 & \tfrac{\sqrt{3}}{2} & -\tfrac{1}{2} \\ 0 & \tfrac{1}{2} & \tfrac{\sqrt{3}}{2} \end{bmatrix} = \begin{bmatrix} \tfrac{\sqrt{3}}{8} & -\tfrac{\sqrt{3}}{16} & \tfrac{1}{16} \\ \tfrac{1}{8} & \tfrac{3}{16} & -\tfrac{\sqrt{3}}{16} \\ 0 & \tfrac{1}{8} & \tfrac{\sqrt{3}}{8} \end{bmatrix}$$

**(b)** The reflections and projection compose to

$$\begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{bmatrix}$$

**(c)** The rotation matrices compose to

$$\begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & -1 \\ -1 & 0 & 0 \end{bmatrix}$$
