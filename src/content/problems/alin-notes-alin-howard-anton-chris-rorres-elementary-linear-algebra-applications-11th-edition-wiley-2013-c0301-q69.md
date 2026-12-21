---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q69.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 21–22, find the eigenvalues and the corresponding eigenspaces of the stated matrix operator on $\mathbb{R}^3$. Refer to the tables in Section 4.9 and use geometric reasoning to find the answers. No computations are needed.

22. (a) Reflection about the $xz$-plane.
(b) Orthogonal projection onto the $yz$-plane.
(c) Counterclockwise rotation about the positive $y$-axis through an angle of $180^{\circ}$.
(d) Dilation with factor $k$ $(k>1)$.

## Hint

Identify the points fixed by the operation, the points sent to zero, and the points reversed.

## Solution

(a) Reflection about the $xz$-plane: $(x,y,z)\mapsto(x,-y,z)$. Vectors in the $xz$-plane are fixed, so $\lambda=1$ with eigenspace the $xz$-plane, $\operatorname{span}\left\{\begin{bmatrix}1\\0\\0\end{bmatrix},\begin{bmatrix}0\\0\\1\end{bmatrix}\right\}$. Vectors on the $y$-axis are reversed, so $\lambda=-1$ with eigenspace $\operatorname{span}\left\{\begin{bmatrix}0\\1\\0\end{bmatrix}\right\}$.

(b) Orthogonal projection onto the $yz$-plane: $(x,y,z)\mapsto(0,y,z)$. Vectors in the $yz$-plane are fixed, so $\lambda=1$ with eigenspace $\operatorname{span}\left\{\begin{bmatrix}0\\1\\0\end{bmatrix},\begin{bmatrix}0\\0\\1\end{bmatrix}\right\}$. Vectors on the $x$-axis are sent to $0$, so $\lambda=0$ with eigenspace $\operatorname{span}\left\{\begin{bmatrix}1\\0\\0\end{bmatrix}\right\}$.

(c) Rotation about the positive $y$-axis through $180^{\circ}$: $(x,y,z)\mapsto(-x,y,-z)$. Vectors on the $y$-axis are fixed, so $\lambda=1$ with eigenspace $\operatorname{span}\left\{\begin{bmatrix}0\\1\\0\end{bmatrix}\right\}$. Vectors in the $xz$-plane are reversed, so $\lambda=-1$ with eigenspace $\operatorname{span}\left\{\begin{bmatrix}1\\0\\0\end{bmatrix},\begin{bmatrix}0\\0\\1\end{bmatrix}\right\}$.

(d) Dilation with factor $k$: every vector is mapped to $kx$, so the only eigenvalue is $\lambda=k$, and its eigenspace is all of $\mathbb{R}^3$.
