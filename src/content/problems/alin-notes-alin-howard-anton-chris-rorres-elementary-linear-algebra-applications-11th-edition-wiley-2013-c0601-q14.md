---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.9 (Computer Graphics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex109"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 615 / book p. 601)"
rubric_files: []
has_diagram: false
---

## Problem

View 9 is a view of a square with vertices $(0, 0, 0)$, $(1, 0, 0)$, $(1, 1, 0)$, and $(0, 1, 0)$.

(a) What is the coordinate matrix of View 9?

(b) What is the coordinate matrix of View 9 after it is scaled by a factor $1\frac{1}{2}$ in the $x$-direction and $\frac{1}{2}$ in the $y$-direction? Draw a sketch of the scaled view.

(c) What is the coordinate matrix of View 9 after it is translated by the following vector?
$$\begin{bmatrix} -2 \\ -1 \\ 3 \end{bmatrix}$$
Draw a sketch of the translated view.

(d) What is the coordinate matrix of View 9 after it is rotated through an angle of $-30^\circ$ about the $z$-axis? Draw a sketch of the rotated view.

## Hint

The coordinate matrix is $3 \times n$: its columns are the vertices. Scaling is left multiplication by a diagonal matrix, translation is matrix addition, and rotation about the $z$-axis is left multiplication by the rotation matrix.

## Solution

The coordinate matrix $P$ has one column per vertex, in the order listed:
$$P = \begin{bmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
The first row holds the $x$-coordinates, the second the $y$-coordinates, the third the $z$-coordinates.

**(a)** The coordinate matrix of View 9 is $P$ above.

**(b)** The scaling is given by
$$S = \begin{bmatrix} 3/2 & 0 & 0 \\ 0 & 1/2 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad SP = \begin{bmatrix} 0 & 3/2 & 3/2 & 0 \\ 0 & 0 & 1/2 & 1/2 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
The sketch is the rectangle with corners $(0,0)$, $(3/2,0)$, $(3/2,1/2)$, $(0,1/2)$: the square is stretched to width $3/2$ and compressed to height $1/2$.

**(c)** Adding the translation vector to every column gives
$$P + \begin{bmatrix} -2 & -2 & -2 & -2 \\ -1 & -1 & -1 & -1 \\ 3 & 3 & 3 & 3 \end{bmatrix} = \begin{bmatrix} -2 & -1 & -1 & -2 \\ -1 & -1 & 0 & 0 \\ 3 & 3 & 3 & 3 \end{bmatrix}.$$
The sketch is the unit square moved $2$ units left and $1$ unit down, lying in the plane $z = 3$.

**(d)** With $\theta = -30^\circ$,
$$R = \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} \sqrt{3}/2 & 1/2 & 0 \\ -1/2 & \sqrt{3}/2 & 0 \\ 0 & 0 & 1 \end{bmatrix},$$
so
$$RP = \begin{bmatrix} 0 & \sqrt{3}/2 & \sqrt{3}/2 + 1/2 & 1/2 \\ 0 & -1/2 & -1/2 + \sqrt{3}/2 & \sqrt{3}/2 \\ 0 & 0 & 0 & 0 \end{bmatrix} \approx \begin{bmatrix} 0 & 0.866 & 1.366 & 0.5 \\ 0 & -0.5 & 0.366 & 0.866 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
The sketch is the unit square rotated clockwise by $30^\circ$ about the origin, with the vertex at the origin fixed.
