---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q55.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7–12, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

8. $\begin{bmatrix}1&0&-2\\0&0&0\\-2&0&4\end{bmatrix}$

## Hint

Compute $\det(\lambda I-A)$, factor it, and for each root solve $(\lambda I-A)x=0$.

## Solution

With $A=\begin{bmatrix}1&0&-2\\0&0&0\\-2&0&4\end{bmatrix}$,

$$\det(\lambda I-A)=\begin{vmatrix}\lambda-1&0&2\\0&\lambda&0\\2&0&\lambda-4\end{vmatrix}=\lambda\begin{vmatrix}\lambda-1&2\\2&\lambda-4\end{vmatrix}=\lambda\bigl[(\lambda-1)(\lambda-4)-4\bigr]=\lambda(\lambda^2-5\lambda)=\lambda^2(\lambda-5).$$

So the characteristic equation is $\lambda^2(\lambda-5)=0$ and the eigenvalues are $\lambda=0$ (algebraic multiplicity $2$) and $\lambda=5$.

- $\lambda=0$: $A-0I=A=\begin{bmatrix}1&0&-2\\0&0&0\\-2&0&4\end{bmatrix}$, and $x_1-2x_3=0$ with $x_2$ free. Basis: $\left\{\begin{bmatrix}2\\0\\1\end{bmatrix},\begin{bmatrix}0\\1\\0\end{bmatrix}\right\}$.
- $\lambda=5$: $A-5I=\begin{bmatrix}-4&0&-2\\0&-5&0\\-2&0&-1\end{bmatrix}$, so $x_2=0$ and $x_3=-2x_1$. Basis: $\left\{\begin{bmatrix}1\\0\\-2\end{bmatrix}\right\}$.
