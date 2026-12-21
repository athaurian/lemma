---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q67.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 19–20, find the eigenvalues and the corresponding eigenspaces of the stated matrix operator on $\mathbb{R}^2$. Refer to the tables in Section 4.9 and use geometric reasoning to find the answers. No computations are needed.

20. (a) Reflection about the $y$-axis.
(b) Rotation about the origin through a positive angle of $180^{\circ}$.
(c) Dilation with factor $k$ $(k>1)$.
(d) Expansion in the $y$-direction with factor $k$ $(k>1)$.
(e) Shear in the $y$-direction by a factor $k$ $(k\neq 0)$.

## Hint

Ask which vectors are left unchanged or sent to a scalar multiple of themselves by the geometric operation.

## Solution

(a) Reflection about the $y$-axis: vectors on the $y$-axis are fixed, so $\lambda=1$ with eigenspace $\operatorname{span}\left\{\begin{bmatrix}0\\1\end{bmatrix}\right\}$. Vectors on the $x$-axis are reversed, so $\lambda=-1$ with eigenspace $\operatorname{span}\left\{\begin{bmatrix}1\\0\end{bmatrix}\right\}$.

(b) Rotation through $180^{\circ}$: every vector is mapped to $-x$, so the only eigenvalue is $\lambda=-1$ and its eigenspace is all of $\mathbb{R}^2$.

(c) Dilation with factor $k$: every vector is mapped to $kx$, so the only eigenvalue is $\lambda=k$ and its eigenspace is all of $\mathbb{R}^2$.

(d) Expansion in the $y$-direction with factor $k$: $(x,y)\mapsto(x,ky)$. Vectors on the $x$-axis are fixed ($\lambda=1$, eigenspace $\operatorname{span}\left\{\begin{bmatrix}1\\0\end{bmatrix}\right\}$), and vectors on the $y$-axis are multiplied by $k$ ($\lambda=k$, eigenspace $\operatorname{span}\left\{\begin{bmatrix}0\\1\end{bmatrix}\right\}$).

(e) Shear in the $y$-direction by factor $k\neq 0$: $(x,y)\mapsto(x,kx+y)$. A vector is unchanged exactly when $x=0$, so $\lambda=1$ with eigenspace the $y$-axis, $\operatorname{span}\left\{\begin{bmatrix}0\\1\end{bmatrix}\right\}$. If $x\neq 0$ the image differs from $(x,y)$ in the second coordinate, so there are no other eigenvalues.
