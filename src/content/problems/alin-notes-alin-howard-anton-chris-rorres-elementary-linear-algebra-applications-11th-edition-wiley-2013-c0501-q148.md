---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "determinants"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546 / book p. 532)"
rubric_files: []
references:
  - kind: section
    label: "Equation (11)"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 545
    excerpt: |
      $\begin{vmatrix} x & y & z & 1 \\ x_1 & y_1 & z_1 & 1 \\ x_2 & y_2 & z_2 & 1 \\ x_3 & y_3 & z_3 & 1 \end{vmatrix} = 0$
has_diagram: false
---

## Problem

Show that Equation (11) is the equation of the plane in 3-space that passes through three given noncollinear points.

## Hint

Expand along the first row. The equation vanishes at each point because two rows coincide. Noncollinearity makes the normal vector nonzero.

## Solution

Let
\[G(x,y,z) = \begin{vmatrix} x & y & z & 1 \\ x_1 & y_1 & z_1 & 1 \\ x_2 & y_2 & z_2 & 1 \\ x_3 & y_3 & z_3 & 1 \end{vmatrix}.\]
Expanding along the first row gives
\[G(x,y,z) = c_1x + c_2y + c_3z + c_4,\]
a linear equation. At $(x_i,y_i,z_i)$ the first row equals row $i+1$, so $G$ vanishes there.

The coefficients $c_1, c_2, c_3$ are (up to sign) the $3 \times 3$ minors obtained by deleting the first row and one of the first three columns. In particular, $(c_1,c_2,c_3)$ is a normal vector to the plane, and it is nonzero exactly when the three points are noncollinear. More explicitly,
\[(c_1, c_2, c_3) = \pm(\mathbf{p}_2 - \mathbf{p}_1) \times (\mathbf{p}_3 - \mathbf{p}_1),\]
which is nonzero for noncollinear points. Hence $G = 0$ is a plane, and it contains the three points. Since three noncollinear points determine a unique plane, this is that plane.
