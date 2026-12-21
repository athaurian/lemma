---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 14
question_label: "T1"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q154.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546-547 / book p. 532-533)"
rubric_files: []
has_diagram: false
---

## Problem

The general equation of a quadric surface is given by
\[a_1x^2 + a_2y^2 + a_3z^2 + a_4xy + a_5xz + a_6yz + a_7x + a_8y + a_9z + a_{10} = 0.\]
Given nine points on this surface, it may be possible to determine its equation.

(a) Show that if the nine points $(x_i, y_i, z_i)$ for $i = 1, 2, 3, \dots, 9$ lie on this surface, and if they determine uniquely the equation of this surface, then its equation can be written in determinant form as
\[\begin{vmatrix} x^2 & y^2 & z^2 & xy & xz & yz & x & y & z & 1 \\ x_1^2 & y_1^2 & z_1^2 & x_1y_1 & x_1z_1 & y_1z_1 & x_1 & y_1 & z_1 & 1 \\ \vdots & & & & & & & & & \vdots \\ x_9^2 & y_9^2 & z_9^2 & x_9y_9 & x_9z_9 & y_9z_9 & x_9 & y_9 & z_9 & 1 \end{vmatrix} = 0.\]

(b) Use the result in part (a) to determine the equation of the quadric surface that passes through the points $(1, 2, 3)$, $(2, 1, 7)$, $(0, 4, 6)$, $(3, -1, 4)$, $(3, 0, 11)$, $(-1, 5, 8)$, $(9, -8, 3)$, $(4, 5, 3)$, and $(-2, 6, 10)$.

## Hint

For (a), substitute the nine points into the general equation and add the equation at the general point $(x,y,z)$. For (b), expand the determinant or compute the null space of the $9 \times 10$ matrix of point rows.

## Solution

(a) The ten coefficients $a_1, \dots, a_{10}$ satisfy ten homogeneous equations: one for each of the nine points and one for the general point $(x,y,z)$. A nontrivial solution exists exactly when the $10 \times 10$ determinant of coefficients vanishes, which is the displayed determinant. If the nine points determine the surface uniquely, the coefficient vector is unique up to a scalar, so the determinant equation is precisely the equation of the surface. It vanishes at each given point because the first row then equals one of the other rows.

(b) The null space of the $9 \times 10$ matrix of point rows is one-dimensional. A basis vector gives, after clearing denominators,
\[x^2 + 4xz - 12x - y^2 + 4yz - 10y - 13z + 38 = 0.\]
Substituting any of the nine points gives $0$, as required.
