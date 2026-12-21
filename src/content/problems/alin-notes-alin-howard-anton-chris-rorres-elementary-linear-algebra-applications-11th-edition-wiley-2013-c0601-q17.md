---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.9 (Computer Graphics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex109"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF pp. 615-616 / book pp. 601-602)"
rubric_files: []
has_diagram: false
---

## Problem

(a) View 13 is View 1 subject to the following five transformations:

1. Scale by a factor of $\frac{1}{2}$ in the $x$-direction, $2$ in the $y$-direction, and $\frac{1}{3}$ in the $z$-direction.
2. Translate $\frac{1}{2}$ unit in the $x$-direction.
3. Rotate $20^\circ$ about the $x$-axis.
4. Rotate $-45^\circ$ about the $y$-axis.
5. Rotate $90^\circ$ about the $z$-axis.

Construct the five matrices $M_1$, $M_2$, $M_3$, $M_4$, and $M_5$ associated with these five transformations.

(b) If $P$ is the coordinate matrix of View 1 and $P'$ is the coordinate matrix of View 13, express $P'$ in terms of $M_1$, $M_2$, $M_3$, $M_4$, $M_5$, and $P$.

## Hint

Four of the five transformations are linear, so they act by left multiplication. Translation is not linear: it acts by adding to every column the same vector, and only a homogeneous coordinate turns it into a matrix product (see Exercise 7).

## Solution

**(a)** The matrices, in the order the transformations are applied, are
$$M_1 = \begin{bmatrix} 1/2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1/3 \end{bmatrix},$$
$$M_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \cos 20^\circ & -\sin 20^\circ \\ 0 & \sin 20^\circ & \cos 20^\circ \end{bmatrix}, \quad M_4 = \begin{bmatrix} \cos 45^\circ & 0 & -\cos 45^\circ \\ 0 & 1 & 0 \\ \sin 45^\circ & 0 & \cos 45^\circ \end{bmatrix}, \quad M_5 = \begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
Here $M_4 = R_y(-45^\circ)$ and $M_5 = R_z(90^\circ)$. The translation is $P \mapsto P + M_2$ with
$$M_2 = \begin{bmatrix} 1/2 & 1/2 & \cdots & 1/2 \\ 0 & 0 & \cdots & 0 \\ 0 & 0 & \cdots & 0 \end{bmatrix},$$
a $3 \times n$ matrix of the same size as $P$, because a translation cannot be written as a $3 \times 3$ matrix product.

**(b)** Applying the transformations in order,
$$P' = M_5M_4M_3(M_1P + M_2) = M_5M_4M_3M_1P + M_5M_4M_3M_2.$$
If the translation is written in homogeneous coordinates (Exercise 7), the $4 \times 4$ matrix is
$$\widetilde{M}_2 = \begin{bmatrix} 1 & 0 & 0 & 1/2 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix},$$
and with $\widetilde{P} = \begin{bmatrix} P \\ \mathbf{1}^T \end{bmatrix}$ the whole chain becomes the single product
$$\widetilde{P}' = \widetilde{M}_5\widetilde{M}_4\widetilde{M}_3\widetilde{M}_2\widetilde{M}_1\widetilde{P},$$
where each $\widetilde{M}_j$ is the corresponding matrix with an extra last row and column $(0, 0, 0, 1)$.
