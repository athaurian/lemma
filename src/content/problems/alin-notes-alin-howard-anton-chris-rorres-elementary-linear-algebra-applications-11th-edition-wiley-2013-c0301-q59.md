---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q59.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7–12, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

12. $\begin{bmatrix}1&-3&3\\3&-5&3\\6&-6&4\end{bmatrix}$

## Hint

Compute $\det(\lambda I-A)$, factor it, and for each root solve $(\lambda I-A)x=0$.

## Solution

With $A=\begin{bmatrix}1&-3&3\\3&-5&3\\6&-6&4\end{bmatrix}$,

$$\det(\lambda I-A)=\begin{vmatrix}\lambda-1&3&-3\\-3&\lambda+5&-3\\-6&6&\lambda-4\end{vmatrix}.$$

Expanding along the first row and simplifying,

$$\det(\lambda I-A)=(\lambda-1)\bigl[(\lambda+5)(\lambda-4)+18\bigr]-3\bigl[-3(\lambda-4)-18\bigr]-3\bigl[-18+6(\lambda+5)\bigr]$$

$$=(\lambda-1)(\lambda^2+\lambda-2)+3(3\lambda+6)-3(6\lambda+12)=(\lambda-1)^2(\lambda+2)-9(\lambda+2)$$

$$=(\lambda+2)\bigl[(\lambda-1)^2-9\bigr]=(\lambda+2)(\lambda^2-2\lambda-8)=(\lambda+2)^2(\lambda-4).$$

So the characteristic equation is $(\lambda+2)^2(\lambda-4)=0$ and the eigenvalues are $\lambda=-2$ (algebraic multiplicity $2$) and $\lambda=4$.

- $\lambda=-2$: $A+2I=\begin{bmatrix}3&-3&3\\3&-3&3\\6&-6&6\end{bmatrix}$, so $x_1-x_2+x_3=0$. Basis: $\left\{\begin{bmatrix}1\\1\\0\end{bmatrix},\begin{bmatrix}-1\\0\\1\end{bmatrix}\right\}$.
- $\lambda=4$: $A-4I=\begin{bmatrix}-3&-3&3\\3&-9&3\\6&-6&0\end{bmatrix}\to\begin{bmatrix}1&1&-1\\0&-4&2\\0&0&0\end{bmatrix}$, so $x_2=x_1$ and $x_3=2x_1$. Basis: $\left\{\begin{bmatrix}1\\1\\2\end{bmatrix}\right\}$.
