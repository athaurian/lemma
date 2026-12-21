---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 87
question_label: "4.9 Exercise 21"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q87.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 282 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Using Example 2 as a model, describe the matrix operator whose standard matrix is given, and then show in a coordinate system its effect on the unit square.

(a) $A_1 = \begin{bmatrix} \tfrac{1}{2} & 0 \\ 0 & \tfrac{1}{2} \end{bmatrix}$ (b) $A_2 = \begin{bmatrix} 1 & 0 \\ 0 & \tfrac{1}{2} \end{bmatrix}$ (c) $A_3 = \begin{bmatrix} 1 & 0 \\ \tfrac{1}{2} & 1 \end{bmatrix}$ (d) $A_4 = \begin{bmatrix} 1 & 0 \\ -\tfrac{1}{2} & 1 \end{bmatrix}$

## Hint

Read the columns as the images of $\mathbf{e}_1$ and $\mathbf{e}_2$. A diagonal matrix scales coordinates, and a matrix with a nonzero off-diagonal entry shears.

## Solution

The unit square has vertices $(0,0)$, $(1,0)$, $(1,1)$, $(0,1)$, and the image is the parallelogram on the images of these vertices.

**(a)** $A_1$ is a uniform contraction with factor $\tfrac{1}{2}$. The unit square becomes the square with vertices $(0,0)$, $(\tfrac{1}{2},0)$, $(\tfrac{1}{2},\tfrac{1}{2})$, $(0,\tfrac{1}{2})$.

**(b)** $A_2$ is a compression in the $y$-direction with factor $\tfrac{1}{2}$: $(x,y) \mapsto (x, \tfrac{1}{2}y)$. The image is the rectangle with vertices $(0,0)$, $(1,0)$, $(1,\tfrac{1}{2})$, $(0,\tfrac{1}{2})$.

**(c)** $A_3$ is a shear in the $y$-direction by factor $\tfrac{1}{2}$: $(x,y) \mapsto (x, y + \tfrac{1}{2}x)$. The image is the parallelogram with vertices $(0,0)$, $(1,0)$, $(1,\tfrac{3}{2})$, $(0,1)$.

**(d)** $A_4$ is a shear in the $y$-direction by factor $-\tfrac{1}{2}$: $(x,y) \mapsto (x, y - \tfrac{1}{2}x)$. The image is the parallelogram with vertices $(0,0)$, $(1,0)$, $(1,\tfrac{1}{2})$, $(0,1)$.

In each case the area of the image is $|\det A| = \tfrac{1}{4}, \tfrac{1}{2}, 1, 1$ times the area of the unit square.
