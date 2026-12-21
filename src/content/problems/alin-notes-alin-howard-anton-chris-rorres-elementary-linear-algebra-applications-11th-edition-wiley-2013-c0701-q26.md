---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.19 (Warps and Morphs)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1019"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q26.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 719 / book p. 705)"
rubric_files: []
has_diagram: false
---

## Problem

(a) The centroid of a triangle lies on the line segment connecting any one of the three vertices of the triangle with the midpoint of the opposite side. Its location on this line segment is two-thirds of the distance from the vertex. If the three vertices are given by the vectors $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$, write the centroid as a convex combination of these three vectors.

(b) Use your result in part (a) to find the vector defining the centroid of the triangle with the three vertices $\begin{bmatrix} 2 \\ 3 \end{bmatrix}$, $\begin{bmatrix} 5 \\ 2 \end{bmatrix}$, and $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$.

## Hint

The midpoint of the side opposite $\mathbf{v}_1$ is $\frac{1}{2}(\mathbf{v}_2+\mathbf{v}_3)$ and the centroid is two-thirds of the way from $\mathbf{v}_1$ to it.

## Solution

(a) The midpoint of the side opposite $\mathbf{v}_1$ is $\mathbf{m} = \frac{1}{2}(\mathbf{v}_2+\mathbf{v}_3)$. The centroid is
$$\mathbf{c} = \mathbf{v}_1 + \frac{2}{3}(\mathbf{m}-\mathbf{v}_1) = \frac{1}{3}\mathbf{v}_1 + \frac{1}{3}\mathbf{v}_2 + \frac{1}{3}\mathbf{v}_3.$$
The coefficients are nonnegative and sum to one, so this is the required convex combination.

(b) With $\mathbf{v}_1 = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 5 \\ 2 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$,
$$\mathbf{c} = \frac{1}{3}\left( \begin{bmatrix} 2 \\ 3 \end{bmatrix} + \begin{bmatrix} 5 \\ 2 \end{bmatrix} + \begin{bmatrix} 1 \\ 1 \end{bmatrix} \right) = \frac{1}{3}\begin{bmatrix} 8 \\ 6 \end{bmatrix} = \begin{bmatrix} 8/3 \\ 2 \end{bmatrix}.$$
