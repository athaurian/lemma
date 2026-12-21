---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q77.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

20. A rectangular $x''y''z''$-coordinate system is obtained by first rotating a rectangular $xyz$-coordinate system $60^\circ$ counterclockwise about the $z$-axis (looking down the positive $z$-axis) to obtain an $x'y'z'$-coordinate system, and then rotating the $x'y'z'$-coordinate system $45^\circ$ counterclockwise about the $y'$-axis (looking along the positive $y'$-axis toward the origin). Find a matrix $A$ such that
$$\begin{bmatrix} x'' \\ y'' \\ z'' \end{bmatrix} = A\begin{bmatrix} x \\ y \\ z \end{bmatrix}$$
where $(x, y, z)$ and $(x'', y'', z'')$ are the $xyz$- and $x''y''z''$-coordinates of the same point.

## Hint

Each rotation of axes has its own coordinate matrix, and the second acts on the result of the first, so multiply the matrices in the order of the transformations.

## Solution

The first coordinate change is $A_z(60^\circ) = \begin{bmatrix} \frac{1}{2} & \frac{\sqrt{3}}{2} & 0 \\ -\frac{\sqrt{3}}{2} & \frac{1}{2} & 0 \\ 0 & 0 & 1 \end{bmatrix}$ and the second is $A_y(45^\circ) = \begin{bmatrix} \frac{\sqrt{2}}{2} & 0 & -\frac{\sqrt{2}}{2} \\ 0 & 1 & 0 \\ \frac{\sqrt{2}}{2} & 0 & \frac{\sqrt{2}}{2} \end{bmatrix}$. Applying the first and then the second gives
$$A = A_y(45^\circ)A_z(60^\circ) = \begin{bmatrix} \frac{\sqrt{2}}{4} & \frac{\sqrt{6}}{4} & -\frac{\sqrt{2}}{2} \\ -\frac{\sqrt{3}}{2} & \frac{1}{2} & 0 \\ \frac{\sqrt{2}}{4} & \frac{\sqrt{6}}{4} & \frac{\sqrt{2}}{2} \end{bmatrix}.$$
