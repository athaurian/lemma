---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q66.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 19–20, find the eigenvalues and the corresponding eigenspaces of the stated matrix operator on $\mathbb{R}^2$. Refer to the tables in Section 4.9 and use geometric reasoning to find the answers. No computations are needed.

19. (a) Reflection about the line $y=x$.
(b) Orthogonal projection onto the $x$-axis.
(c) Rotation about the origin through a positive angle of $90^{\circ}$.
(d) Contraction with factor $k$ $(0\le k<1)$.
(e) Shear in the $x$-direction by a factor $k$ $(k\neq 0)$.

## Hint

Ask which vectors are left unchanged or sent to a scalar multiple of themselves by the geometric operation.

## Solution

(a) Reflection about the line $y=x$: vectors on the line $y=x$ are fixed, so $\lambda=1$ with eigenspace $\left\{\begin{bmatrix}t\\t\end{bmatrix}:t\in\mathbb{R}\right\}=\operatorname{span}\left\{\begin{bmatrix}1\\1\end{bmatrix}\right\}$. Vectors on the perpendicular line $y=-x$ are reversed, so $\lambda=-1$ with eigenspace $\operatorname{span}\left\{\begin{bmatrix}1\\-1\end{bmatrix}\right\}$.

(b) Orthogonal projection onto the $x$-axis: vectors on the $x$-axis are unchanged, so $\lambda=1$ with eigenspace the $x$-axis, $\operatorname{span}\left\{\begin{bmatrix}1\\0\end{bmatrix}\right\}$. Vectors on the $y$-axis are sent to $0$, so $\lambda=0$ with eigenspace the $y$-axis, $\operatorname{span}\left\{\begin{bmatrix}0\\1\end{bmatrix}\right\}$.

(c) Rotation through $90^{\circ}$: every nonzero vector is rotated to a perpendicular vector, so no nonzero vector is mapped to a multiple of itself. There are no real eigenvalues. (Over $\mathbb{C}$ the eigenvalues are $\pm i$.)

(d) Contraction with factor $k$: every vector is mapped to $kx$, so every nonzero vector is an eigenvector with eigenvalue $k$. There is one eigenvalue $\lambda=k$ (if $k=0$, $\lambda=0$), and its eigenspace is all of $\mathbb{R}^2$.

(e) Shear in the $x$-direction by factor $k\neq 0$: $(x,y)\mapsto(x+ky,y)$. A vector is unchanged exactly when $y=0$, so $\lambda=1$ with eigenspace the $x$-axis, $\operatorname{span}\left\{\begin{bmatrix}1\\0\end{bmatrix}\right\}$. If $y\neq 0$ the image $(x+ky,y)$ differs from $(x,y)$ in the first coordinate, so there are no other eigenvalues.
