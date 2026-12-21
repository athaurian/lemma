---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q53.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 5–6, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

6. (a) $\begin{bmatrix}2&1\\1&2\end{bmatrix}$ (b) $\begin{bmatrix}2&-3\\0&2\end{bmatrix}$ (c) $\begin{bmatrix}2&0\\0&2\end{bmatrix}$ (d) $\begin{bmatrix}1&2\\-2&-1\end{bmatrix}$

## Hint

For a $2\times 2$ matrix the characteristic equation is $\lambda^2-\operatorname{tr}(A)\lambda+\det(A)=0$. For each eigenvalue $\lambda$, solve $(\lambda I-A)x=0$ to get a basis of the eigenspace.

## Solution

(a) $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$. Then

$$\det(\lambda I-A)=\begin{vmatrix}\lambda-2&-1\\-1&\lambda-2\end{vmatrix}=(\lambda-2)^2-1=\lambda^2-4\lambda+3=(\lambda-3)(\lambda-1)=0,$$

so the eigenvalues are $\lambda=3$ and $\lambda=1$.

- For $\lambda=3$: $A-3I=\begin{bmatrix}-1&1\\1&-1\end{bmatrix}\to\begin{bmatrix}1&-1\\0&0\end{bmatrix}$, so $x_1=x_2$ and a basis is $\left\{\begin{bmatrix}1\\1\end{bmatrix}\right\}$.
- For $\lambda=1$: $A-I=\begin{bmatrix}1&1\\1&1\end{bmatrix}\to\begin{bmatrix}1&1\\0&0\end{bmatrix}$, so $x_1=-x_2$ and a basis is $\left\{\begin{bmatrix}1\\-1\end{bmatrix}\right\}$.

(b) $A=\begin{bmatrix}2&-3\\0&2\end{bmatrix}$. Then $\det(\lambda I-A)=\begin{vmatrix}\lambda-2&3\\0&\lambda-2\end{vmatrix}=(\lambda-2)^2=0$, so $\lambda=2$ is the only eigenvalue. From $A-2I=\begin{bmatrix}0&-3\\0&0\end{bmatrix}$ we get $x_2=0$, so a basis is $\left\{\begin{bmatrix}1\\0\end{bmatrix}\right\}$.

(c) $A=\begin{bmatrix}2&0\\0&2\end{bmatrix}=2I$. Then $\det(\lambda I-A)=(\lambda-2)^2=0$, so $\lambda=2$ is the only eigenvalue, and its eigenspace is all of $\mathbb{R}^2$ with basis $\left\{\begin{bmatrix}1\\0\end{bmatrix},\begin{bmatrix}0\\1\end{bmatrix}\right\}$.

(d) $A=\begin{bmatrix}1&2\\-2&-1\end{bmatrix}$. Then

$$\det(\lambda I-A)=\begin{vmatrix}\lambda-1&-2\\2&\lambda+1\end{vmatrix}=(\lambda-1)(\lambda+1)+4=\lambda^2+3=0,$$

so the eigenvalues are $\lambda=\sqrt{3}\,i$ and $\lambda=-\sqrt{3}\,i$ (there are no real eigenvalues).

- For $\lambda=\sqrt{3}\,i$: $A-\sqrt{3}\,i\,I=\begin{bmatrix}1-\sqrt{3}\,i&2\\-2&-1-\sqrt{3}\,i\end{bmatrix}$. The first row gives $x_2=\dfrac{-1+\sqrt{3}\,i}{2}x_1$, so with $x_1=2$ a basis is $\left\{\begin{bmatrix}2\\-1+\sqrt{3}\,i\end{bmatrix}\right\}$.
- For $\lambda=-\sqrt{3}\,i$: similarly a basis is $\left\{\begin{bmatrix}2\\-1-\sqrt{3}\,i\end{bmatrix}\right\}$.
