---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.9 (Computer Graphics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex109"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 616 / book p. 602)"
rubric_files: []
has_diagram: false
---

## Problem

(a) View 14 is View 1 subject to the following seven transformations:

1. Scale by a factor of $.3$ in the $x$-direction and by a factor of $.5$ in the $y$-direction.
2. Rotate $45^\circ$ about the $x$-axis.
3. Translate $1$ unit in the $x$-direction.
4. Rotate $35^\circ$ about the $y$-axis.
5. Rotate $-45^\circ$ about the $z$-axis.
6. Translate $1$ unit in the $z$-direction.
7. Scale by a factor of $2$ in the $x$-direction.

Construct the matrices $M_1$, $M_2$, $\ldots$, $M_7$ associated with these seven transformations.

(b) If $P$ is the coordinate matrix of View 1 and $P'$ is the coordinate matrix of View 14, express $P'$ in terms of $M_1$, $M_2$, $\ldots$, $M_7$, and $P$.

## Hint

List the matrices in the order the transformations are applied. The two translations are additions, not matrix products, unless you pass to homogeneous coordinates.

## Solution

**(a)** In the order applied:
$$M_1 = \begin{bmatrix} .3 & 0 & 0 \\ 0 & .5 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad M_2 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \cos 45^\circ & -\sin 45^\circ \\ 0 & \sin 45^\circ & \cos 45^\circ \end{bmatrix},$$
$$M_4 = \begin{bmatrix} \cos 35^\circ & 0 & \sin 35^\circ \\ 0 & 1 & 0 \\ -\sin 35^\circ & 0 & \cos 35^\circ \end{bmatrix}, \qquad M_5 = \begin{bmatrix} \cos 45^\circ & \sin 45^\circ & 0 \\ -\sin 45^\circ & \cos 45^\circ & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad M_7 = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
The translations are additions: $M_3$ adds $\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$ to every column and $M_6$ adds $\begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$ to every column.

**(b)** Applying the transformations in order,
$$P' = M_7\left(M_6\left(M_5M_4\left(M_2M_1P + M_3\right)\right)\right) = M_7M_6M_5M_4M_2M_1P + M_7M_6M_5M_4M_3 + M_7M_6M_6,$$
with the last term understood as $M_7M_6$ acting on the translation vector $[0,0,1]^T$, that is, $P' = M_7M_6M_5M_4M_2M_1P + M_7M_6M_5M_4M_3 + M_7 \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$ repeated across the columns.

In homogeneous coordinates (Exercise 7) each transformation becomes a $4 \times 4$ matrix, with
$$\widetilde{M}_3 = \begin{bmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \qquad \widetilde{M}_6 = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix},$$
and then $\widetilde{P}' = \widetilde{M}_7\widetilde{M}_6\widetilde{M}_5\widetilde{M}_4\widetilde{M}_3\widetilde{M}_2\widetilde{M}_1\widetilde{P}$ is a single matrix product.
