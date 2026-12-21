---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q97.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, find a matrix $P$ that diagonalizes $A$, and check your work by computing $P^{-1}AP$.

8. $A=\begin{bmatrix}1&0&0\\0&1&1\\0&1&1\end{bmatrix}$

## Hint

The matrix is symmetric, so it is diagonalizable. Find the roots of the characteristic polynomial and a basis of each eigenspace.

## Solution

Expanding along the first row,
$$\det(\lambda I-A)=(\lambda-1)\begin{vmatrix}\lambda-1&-1\\-1&\lambda-1\end{vmatrix}=(\lambda-1)\left((\lambda-1)^2-1\right)=\lambda(\lambda-1)(\lambda-2).$$
The eigenvalues are $0$, $1$ and $2$, all of algebraic multiplicity $1$.

For $\lambda=0$, $A\mathbf{x}=0$ gives $x_1=0$ and $x_2+x_3=0$, so take $\mathbf{v}_1=\begin{bmatrix}0\\1\\-1\end{bmatrix}$.

For $\lambda=1$, $(A-I)\mathbf{x}=0$ gives $x_3=0$ and $x_2=0$, so take $\mathbf{v}_2=\begin{bmatrix}1\\0\\0\end{bmatrix}$.

For $\lambda=2$, $(A-2I)\mathbf{x}=0$ gives $-x_1=0$ and $x_2-x_3=0$, so take $\mathbf{v}_3=\begin{bmatrix}0\\1\\1\end{bmatrix}$.

With
$$P=\begin{bmatrix}0&1&0\\1&0&1\\-1&0&1\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}0&\tfrac12&-\tfrac12\\1&0&0\\0&\tfrac12&\tfrac12\end{bmatrix},$$
a direct computation gives
$$P^{-1}AP=\begin{bmatrix}0&0&0\\0&1&0\\0&0&2\end{bmatrix},$$
so $P$ diagonalizes $A$.
