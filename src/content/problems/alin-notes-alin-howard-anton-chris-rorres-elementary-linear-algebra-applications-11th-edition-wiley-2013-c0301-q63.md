---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q63.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–16, find the eigenvalues and a basis for each eigenspace of the linear operator defined by the stated formula. [Suggestion: Work with the standard matrix for the operator.]

16. $T(x,y,z)=(2x-y-z,\,x-z,\,-x+y+2z)$

## Hint

Write the operator as a matrix acting on column vectors, then solve $\det(\lambda I-A)=0$ and $(\lambda I-A)x=0$.

## Solution

The images of the standard basis vectors are $T(1,0,0)=(2,1,-1)$, $T(0,1,0)=(-1,0,1)$ and $T(0,0,1)=(-1,-1,2)$, so the standard matrix is

$$A=\begin{bmatrix}2&-1&-1\\1&0&-1\\-1&1&2\end{bmatrix}.$$

Then

$$\det(\lambda I-A)=\begin{vmatrix}\lambda-2&1&1\\-1&\lambda&1\\1&-1&\lambda-2\end{vmatrix}=(\lambda-2)\bigl[\lambda(\lambda-2)+1\bigr]-\bigl[-(\lambda-2)-1\bigr]+\bigl[1-\lambda\bigr]$$

$$=(\lambda-2)(\lambda-1)^2+(\lambda-1)-(\lambda-1)=(\lambda-2)(\lambda-1)^2.$$

So the eigenvalues are $\lambda=1$ (algebraic multiplicity $2$) and $\lambda=2$.

- $\lambda=1$: $A-I=\begin{bmatrix}1&-1&-1\\1&-1&-1\\-1&1&1\end{bmatrix}$, so $x_1-x_2-x_3=0$. A basis is $\left\{\begin{bmatrix}1\\1\\0\end{bmatrix},\begin{bmatrix}1\\0\\1\end{bmatrix}\right\}$.
- $\lambda=2$: $A-2I=\begin{bmatrix}0&-1&-1\\1&-2&-1\\-1&1&0\end{bmatrix}$, so $x_2=-x_3$ and $x_1=-x_3$. A basis is $\left\{\begin{bmatrix}-1\\-1\\1\end{bmatrix}\right\}$ (equivalently $\left\{\begin{bmatrix}1\\1\\-1\end{bmatrix}\right\}$).
