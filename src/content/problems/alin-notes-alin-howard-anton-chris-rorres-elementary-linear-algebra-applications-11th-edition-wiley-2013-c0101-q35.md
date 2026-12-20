---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.10 (Leontief Input-Output Models)"
paper_slug: "alin-anton-11e-es110"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 115)"
rubric_files: []
has_diagram: false
---
## Problem

Consider an open economy with consumption matrix

$$C = \begin{bmatrix}c_{11} & c_{12}\\ c_{21} & 0\end{bmatrix}.$$

Show that the Leontief equation $x - Cx = d$ has a unique solution for every demand vector $d$ if $c_{21}c_{12} < 1 - c_{11}$.

## Hint

The equation $x - Cx = d$ has a unique solution for every $d$ exactly when $I - C$ is invertible, that is, when its determinant is nonzero.

## Solution

Write the Leontief equation as $(I - C)x = d$. Here

$$I - C = \begin{bmatrix}1 - c_{11} & -c_{12}\\ -c_{21} & 1\end{bmatrix},$$

so

$$\det(I - C) = (1 - c_{11})(1) - (-c_{12})(-c_{21}) = 1 - c_{11} - c_{12}c_{21}.$$

If $c_{21}c_{12} < 1 - c_{11}$, then $\det(I - C) > 0$, in particular $\det(I - C) \neq 0$, so $I - C$ is invertible. Hence for every demand vector $d$,

$$x = (I - C)^{-1}d$$

is the unique solution.