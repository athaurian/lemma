---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "determinants"
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546 / book p. 532)"
rubric_files: []
references:
  - kind: section
    label: "Equation (12)"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 545
    excerpt: |
      $\begin{vmatrix} x^2+y^2+z^2 & x & y & z & 1 \\ x_1^2+y_1^2+z_1^2 & x_1 & y_1 & z_1 & 1 \\ x_2^2+y_2^2+z_2^2 & x_2 & y_2 & z_2 & 1 \\ x_3^2+y_3^2+z_3^2 & x_3 & y_3 & z_3 & 1 \\ x_4^2+y_4^2+z_4^2 & x_4 & y_4 & z_4 & 1 \end{vmatrix} = 0$
has_diagram: false
---

## Problem

Show that Equation (12) is the equation of the sphere in 3-space that passes through four given noncoplanar points.

## Hint

Expand along the first row. The coefficient of $x^2 + y^2 + z^2$ is the determinant of the $4 \times 4$ matrix of point rows, which is nonzero exactly when the points are noncoplanar.

## Solution

Let
\[H(x,y,z) = \begin{vmatrix} x^2+y^2+z^2 & x & y & z & 1 \\ x_1^2+y_1^2+z_1^2 & x_1 & y_1 & z_1 & 1 \\ \vdots & & & & \vdots \\ x_4^2+y_4^2+z_4^2 & x_4 & y_4 & z_4 & 1 \end{vmatrix}.\]
Expanding along the first row gives
\[H(x,y,z) = c_1(x^2 + y^2 + z^2) + c_2x + c_3y + c_4z + c_5.\]
The coefficient $c_1$ is the cofactor of the $(1,1)$ entry, that is, $\pm$ the determinant of the $4 \times 4$ matrix whose rows are $(x_i, y_i, z_i, 1)$. That determinant is nonzero exactly when the four points are not coplanar (their homogeneous coordinate vectors are linearly independent). So $c_1 \neq 0$, and
\[x^2 + y^2 + z^2 + \frac{c_2}{c_1}x + \frac{c_3}{c_1}y + \frac{c_4}{c_1}z + \frac{c_5}{c_1} = 0\]
is a genuine sphere equation (completing squares).

For each given point the first row equals one of the other rows, so $H$ vanishes at all four points. Since four noncoplanar points determine a unique sphere, $H = 0$ is that sphere.
