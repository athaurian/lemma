---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.9 (Computer Graphics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex109"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 615 / book p. 601)"
rubric_files: []
has_diagram: false
---

## Problem

(a) The reflection about the $xz$-plane is defined as the transformation that takes a point $(x_i, y_i, z_i)$ to the point $(x_i, -y_i, z_i)$ (e.g., View 12). If $P$ and $P'$ are the coordinate matrices of a view and its reflection about the $xz$-plane, respectively, find a matrix $M$ such that $P' = MP$.

(b) Analogous to part (a), define the reflection about the $yz$-plane and construct the corresponding transformation matrix. Draw a sketch of View 1 reflected about the $yz$-plane.

(c) Analogous to part (a), define the reflection about the $xy$-plane and construct the corresponding transformation matrix. Draw a sketch of View 1 reflected about the $xy$-plane.

## Hint

A reflection keeps one coordinate and changes the sign of the other. Write the effect as a diagonal matrix with entries $1$ and $-1$.

## Solution

**(a)** The $xz$-plane is the plane $y = 0$, and the reflection changes only the sign of $y$:
$$M = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad M\begin{bmatrix} x_i \\ y_i \\ z_i \end{bmatrix} = \begin{bmatrix} x_i \\ -y_i \\ z_i \end{bmatrix}.$$
So $P' = MP$ reflects every column of $P$ in the $xz$-plane.

**(b)** The reflection about the $yz$-plane (the plane $x = 0$) takes $(x_i, y_i, z_i)$ to $(-x_i, y_i, z_i)$, with matrix
$$M = \begin{bmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
The sketch is View 1 mirrored left to right: the projection onto the screen changes $x$ to $-x$ and keeps $y$, so the truncated pyramid is drawn as its mirror image across the $y$-axis.

**(c)** The reflection about the $xy$-plane (the plane $z = 0$) takes $(x_i, y_i, z_i)$ to $(x_i, y_i, -z_i)$, with matrix
$$M = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}.$$
The sketch of the projection is identical to View 1, because the screen is the $xy$-plane and only the depth $z$ changes sign. What changes is the depth ordering of the object, not its picture on the screen.
