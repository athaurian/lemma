---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.9 (Computer Graphics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex109"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 615 / book p. 601)"
rubric_files: []
has_diagram: false
---

## Problem

(a) If the coordinate matrix of View 9 is multiplied by the matrix
$$\begin{bmatrix} 1 & 1/2 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$
the result is the coordinate matrix of View 10. Such a transformation is called a shear in the $x$-direction with factor $1/2$ with respect to the $y$-coordinate. Show that under such a transformation, a point with coordinates $(x_i, y_i, z_i)$ has new coordinates $(x_i + \frac{1}{2}y_i, y_i, z_i)$.

(b) What are the coordinates of the four vertices of the sheared square in View 10?

(c) The matrix
$$\begin{bmatrix} 1 & 0 & 0 \\ .6 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$
determines a shear in the $y$-direction with factor $.6$ with respect to the $x$-coordinate (an example appears in View 11). Sketch a view of the square in View 9 after such a shearing transformation, and find the new coordinates of its four vertices.

## Hint

Multiply the shear matrix by the column $[x_i, y_i, z_i]^T$ and read off the rows. Apply the same product to each of the four vertices of View 9.

## Solution

The four vertices of View 9 are $(0,0,0)$, $(1,0,0)$, $(1,1,0)$, $(0,1,0)$.

**(a)** For the shear in the $x$-direction,
$$\begin{bmatrix} 1 & 1/2 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} x_i \\ y_i \\ z_i \end{bmatrix} = \begin{bmatrix} x_i + \frac{1}{2}y_i \\ y_i \\ z_i \end{bmatrix}.$$
So the new coordinates are $(x_i + \frac{1}{2}y_i, y_i, z_i)$: each point slides horizontally by half of its height, and $y$ and $z$ do not change.

**(b)** Applying the shear to the four vertices gives
$$(0,0,0), \quad (1,0,0), \quad \left(\frac{3}{2}, 1, 0\right), \quad \left(\frac{1}{2}, 1, 0\right).$$
The square becomes a parallelogram leaning to the right.

**(c)** For the shear in the $y$-direction,
$$\begin{bmatrix} 1 & 0 & 0 \\ .6 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} x_i \\ y_i \\ z_i \end{bmatrix} = \begin{bmatrix} x_i \\ .6x_i + y_i \\ z_i \end{bmatrix}.$$
The four vertices become
$$(0,0,0), \quad (1,.6,0), \quad (1,1.6,0), \quad (0,1,0).$$
The sketch is a parallelogram with horizontal base from $(0,0)$ to $(1,0)$ and top edge from $(0,1)$ to $(1,1.6)$: every point is pushed upward by $.6$ times its $x$-coordinate.
