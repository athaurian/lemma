---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q54.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7–12, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

7. $\begin{bmatrix}4&0&1\\-2&1&0\\-2&0&1\end{bmatrix}$

## Hint

Compute $\det(\lambda I-A)$, factor it, and for each root solve $(\lambda I-A)x=0$.

## Solution

With $A=\begin{bmatrix}4&0&1\\-2&1&0\\-2&0&1\end{bmatrix}$,

$$\det(\lambda I-A)=\begin{vmatrix}\lambda-4&0&-1\\2&\lambda-1&0\\2&0&\lambda-1\end{vmatrix}.$$

Expanding along the first row,

$$\det(\lambda I-A)=(\lambda-4)(\lambda-1)^2-(-1)\bigl(0-2(\lambda-1)\bigr)=(\lambda-4)(\lambda-1)^2+2(\lambda-1)$$

$$=(\lambda-1)\bigl[(\lambda-4)(\lambda-1)+2\bigr]=(\lambda-1)(\lambda^2-5\lambda+6)=(\lambda-1)(\lambda-2)(\lambda-3).$$

So the characteristic equation is $(\lambda-1)(\lambda-2)(\lambda-3)=0$ and the eigenvalues are $\lambda=1,2,3$.

- $\lambda=1$: $A-I=\begin{bmatrix}3&0&1\\-2&0&0\\-2&0&0\end{bmatrix}$, so $x_1=0$ and $3x_1+x_3=0$, hence $x_3=0$ and $x_2$ is free. Basis: $\left\{\begin{bmatrix}0\\1\\0\end{bmatrix}\right\}$.
- $\lambda=2$: $A-2I=\begin{bmatrix}2&0&1\\-2&-1&0\\-2&0&-1\end{bmatrix}$, so $x_3=-2x_1$ and $x_2=-2x_1$. Basis: $\left\{\begin{bmatrix}1\\-2\\-2\end{bmatrix}\right\}$.
- $\lambda=3$: $A-3I=\begin{bmatrix}1&0&1\\-2&-2&0\\-2&0&-2\end{bmatrix}$, so $x_3=-x_1$ and $x_2=-x_1$. Basis: $\left\{\begin{bmatrix}1\\-1\\-1\end{bmatrix}\right\}$.
