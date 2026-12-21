---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q70.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 315 / book p. 301)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ be a $2\times 2$ matrix, and call a line through the origin of $\mathbb{R}^2$ invariant under $A$ if $Ax$ lies on the line when $x$ does. Find equations for all lines in $\mathbb{R}^2$, if any, that are invariant under the given matrix.

23. (a) $A=\begin{bmatrix}4&-1\\2&1\end{bmatrix}$ (b) $A=\begin{bmatrix}0&1\\-1&0\end{bmatrix}$

## Hint

A line through the origin is invariant exactly when a nonzero direction vector of it is an eigenvector of $A$.

## Solution

Let $L=\{tx_0:t\in\mathbb{R}\}$ be a line through the origin with $x_0\ne 0$. The line is invariant under $A$ exactly when $Ax_0$ lies on $L$, that is, $Ax_0=\lambda x_0$ for some scalar $\lambda$. So the invariant lines are precisely the lines through the origin in the directions of the real eigenvectors of $A$ (a line is invariant even when $\lambda=0$, since then $Ax_0=0\in L$).

(a) $A=\begin{bmatrix}4&-1\\2&1\end{bmatrix}$. The characteristic equation is

$$\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)=0,$$

so the eigenvalues are $\lambda=2$ and $\lambda=3$.

- $\lambda=2$: $A-2I=\begin{bmatrix}2&-1\\2&-1\end{bmatrix}$, so $2x_1-x_2=0$ and an eigenvector is $\begin{bmatrix}1\\2\end{bmatrix}$. This gives the line $y=2x$.
- $\lambda=3$: $A-3I=\begin{bmatrix}1&-1\\2&-2\end{bmatrix}$, so $x_1=x_2$ and an eigenvector is $\begin{bmatrix}1\\1\end{bmatrix}$. This gives the line $y=x$.

So the invariant lines are $y=x$ and $y=2x$.

(b) $A=\begin{bmatrix}0&1\\-1&0\end{bmatrix}$. The characteristic equation is

$$\lambda^2+1=0,$$

which has no real solutions. This matrix represents a rotation through $90^{\circ}$, so no line through the origin is mapped into itself, and there are no invariant lines in $\mathbb{R}^2$.
