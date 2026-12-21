---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 88
question_label: "4.9 Exercise 22"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q88.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 282 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Using Example 2 as a model, describe the matrix operator whose standard matrix is given, and then show in a coordinate system its effect on the unit square.

(a) $A_1 = \begin{bmatrix} 3 & 0 \\ 0 & 3 \end{bmatrix}$ (b) $A_2 = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$ (c) $A_3 = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$ (d) $A_4 = \begin{bmatrix} 1 & 0 \\ -3 & 1 \end{bmatrix}$

## Hint

Compare each matrix with the identity: diagonal entries scale coordinates, and the $(2,1)$ entry produces a vertical shear.

## Solution

**(a)** $A_1$ is a uniform dilation with factor $3$. The unit square maps to the square with vertices $(0,0)$, $(3,0)$, $(3,3)$, $(0,3)$.

**(b)** $A_2$ is an expansion in the $y$-direction with factor $3$: $(x,y) \mapsto (x, 3y)$. The image is the rectangle with vertices $(0,0)$, $(1,0)$, $(1,3)$, $(0,3)$.

**(c)** $A_3$ is a shear in the $y$-direction by factor $3$: $(x,y) \mapsto (x, y + 3x)$. The image is the parallelogram with vertices $(0,0)$, $(1,0)$, $(1,4)$, $(0,1)$.

**(d)** $A_4$ is a shear in the $y$-direction by factor $-3$: $(x,y) \mapsto (x, y - 3x)$. The image is the parallelogram with vertices $(0,0)$, $(1,0)$, $(1,-2)$, $(0,1)$.
