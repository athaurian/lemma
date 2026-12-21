---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q57.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7–12, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

10. $\begin{bmatrix}0&1&1\\1&0&1\\1&1&0\end{bmatrix}$

## Hint

Compute $\det(\lambda I-A)$, factor it, and for each root solve $(\lambda I-A)x=0$.

## Solution

With $A=\begin{bmatrix}0&1&1\\1&0&1\\1&1&0\end{bmatrix}$,

$$\det(\lambda I-A)=\begin{vmatrix}\lambda&-1&-1\\-1&\lambda&-1\\-1&-1&\lambda\end{vmatrix}=\lambda(\lambda^2-1)-(-1)(-\lambda-1)+(-1)(1+\lambda)$$

$$=\lambda^3-\lambda-\lambda-1-1-\lambda=\lambda^3-3\lambda-2=(\lambda-2)(\lambda+1)^2.$$

So the characteristic equation is $(\lambda-2)(\lambda+1)^2=0$ and the eigenvalues are $\lambda=2$ and $\lambda=-1$ (algebraic multiplicity $2$).

- $\lambda=2$: $A-2I=\begin{bmatrix}-2&1&1\\1&-2&1\\1&1&-2\end{bmatrix}$. The rows sum to zero, so $x_1=x_2=x_3$. Basis: $\left\{\begin{bmatrix}1\\1\\1\end{bmatrix}\right\}$.
- $\lambda=-1$: $A+I=\begin{bmatrix}1&1&1\\1&1&1\\1&1&1\end{bmatrix}$, so $x_1+x_2+x_3=0$. Basis: $\left\{\begin{bmatrix}1\\-1\\0\end{bmatrix},\begin{bmatrix}1\\0\\-1\end{bmatrix}\right\}$.
