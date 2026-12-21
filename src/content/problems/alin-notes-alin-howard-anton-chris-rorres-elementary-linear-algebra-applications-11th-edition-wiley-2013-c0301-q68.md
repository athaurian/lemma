---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q68.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 21–22, find the eigenvalues and the corresponding eigenspaces of the stated matrix operator on $\mathbb{R}^3$. Refer to the tables in Section 4.9 and use geometric reasoning to find the answers. No computations are needed.

21. (a) Reflection about the $xy$-plane.
(b) Orthogonal projection onto the $xz$-plane.
(c) Counterclockwise rotation about the positive $x$-axis through an angle of $90^{\circ}$.
(d) Contraction with factor $k$ $(0\le k<1)$.

## Hint

Identify the points fixed by the operation, the points sent to zero, and the points reversed.

## Solution

(a) Reflection about the $xy$-plane: $(x,y,z)\mapsto(x,y,-z)$. Vectors in the $xy$-plane are fixed, so $\lambda=1$ with eigenspace the $xy$-plane, $\operatorname{span}\left\{\begin{bmatrix}1\\0\\0\end{bmatrix},\begin{bmatrix}0\\1\\0\end{bmatrix}\right\}$. Vectors on the $z$-axis are reversed, so $\lambda=-1$ with eigenspace the $z$-axis, $\operatorname{span}\left\{\begin{bmatrix}0\\0\\1\end{bmatrix}\right\}$.

(b) Orthogonal projection onto the $xz$-plane: $(x,y,z)\mapsto(x,0,z)$. Vectors in the $xz$-plane are fixed, so $\lambda=1$ with eigenspace $\operatorname{span}\left\{\begin{bmatrix}1\\0\\0\end{bmatrix},\begin{bmatrix}0\\0\\1\end{bmatrix}\right\}$. Vectors on the $y$-axis are sent to $0$, so $\lambda=0$ with eigenspace $\operatorname{span}\left\{\begin{bmatrix}0\\1\\0\end{bmatrix}\right\}$.

(c) Counterclockwise rotation about the positive $x$-axis through $90^{\circ}$: vectors on the $x$-axis are fixed, so $\lambda=1$ with eigenspace $\operatorname{span}\left\{\begin{bmatrix}1\\0\\0\end{bmatrix}\right\}$. On the $yz$-plane the map is a $90^{\circ}$ rotation, which has no real eigenvectors, so there are no other real eigenvalues. (Over $\mathbb{C}$ the remaining eigenvalues are $\pm i$.)

(d) Contraction with factor $k$ maps every vector to $kx$. The only eigenvalue is $\lambda=k$, with eigenspace all of $\mathbb{R}^3$. When $k=0$ the eigenvalue is $0$.
