---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 97
question_label: "4.9 Exercise 31"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q97.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the standard matrix for the operator $T: \mathbb{R}^3 \to \mathbb{R}^3$ that

(a) rotates each vector $30^{\circ}$ counterclockwise about the $z$-axis (looking along the positive $z$-axis toward the origin).

(b) rotates each vector $45^{\circ}$ counterclockwise about the $x$-axis (looking along the positive $x$-axis toward the origin).

(c) rotates each vector $90^{\circ}$ counterclockwise about the $y$-axis (looking along the positive $y$-axis toward the origin).

## Hint

Use the coordinate-axis rotation matrices: $R_z$, $R_x$, and $R_y$ with the given angles.

## Solution

**(a)**

$$R_z(30^{\circ}) = \begin{bmatrix} \tfrac{\sqrt{3}}{2} & -\tfrac{1}{2} & 0 \\ \tfrac{1}{2} & \tfrac{\sqrt{3}}{2} & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

**(b)**

$$R_x(45^{\circ}) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \tfrac{\sqrt{2}}{2} & -\tfrac{\sqrt{2}}{2} \\ 0 & \tfrac{\sqrt{2}}{2} & \tfrac{\sqrt{2}}{2} \end{bmatrix}$$

**(c)**

$$R_y(90^{\circ}) = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{bmatrix}$$
