---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.9 (Computer Graphics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex109"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 616 / book p. 602)"
rubric_files: []
has_diagram: false
---

## Problem

This exercise illustrates a technique for translating a point with coordinates $(x_i, y_i, z_i)$ to a point with coordinates $(x_i + x_0, y_i + y_0, z_i + z_0)$ by matrix multiplication rather than matrix addition.

(a) Let the point $(x_i, y_i, z_i)$ be associated with the column vector
$$v_i = \begin{bmatrix} x_i \\ y_i \\ z_i \\ 1 \end{bmatrix}$$
and let the point $(x_i + x_0, y_i + y_0, z_i + z_0)$ be associated with the column vector
$$v_i' = \begin{bmatrix} x_i + x_0 \\ y_i + y_0 \\ z_i + z_0 \\ 1 \end{bmatrix}.$$
Find a $4 \times 4$ matrix $M$ such that $v_i' = Mv_i$.

(b) Find the specific $4 \times 4$ matrix of the above form that will effect the translation of the point $(4, -2, 3)$ to the point $(-1, 7, 0)$.

## Hint

The last coordinate is the constant $1$. A matrix whose first three rows are the identity with the translation vector in the last column, and whose last row is $(0,0,0,1)$, does the job.

## Solution

**(a)**
$$M = \begin{bmatrix} 1 & 0 & 0 & x_0 \\ 0 & 1 & 0 & y_0 \\ 0 & 0 & 1 & z_0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
Indeed,
$$Mv_i = \begin{bmatrix} x_i + x_0 \\ y_i + y_0 \\ z_i + z_0 \\ 1 \end{bmatrix} = v_i'.$$
The extra coordinate $1$ is what lets the translation vector be added by a matrix product.

**(b)** We need $x_0 = -1 - 4 = -5$, $y_0 = 7 - (-2) = 9$, $z_0 = 0 - 3 = -3$, so
$$M = \begin{bmatrix} 1 & 0 & 0 & -5 \\ 0 & 1 & 0 & 9 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
