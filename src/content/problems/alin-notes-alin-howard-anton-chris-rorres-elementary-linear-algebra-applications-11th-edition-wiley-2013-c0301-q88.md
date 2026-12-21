---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 41
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q88.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 316 / book p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

T1. For the given matrix $A$, find the characteristic polynomial and the eigenvalues, and then use the method of Example 7 to find bases for the eigenspaces.

$$A=\begin{bmatrix}-8&33&38&173&-30\\0&0&-1&-4&0\\0&0&-5&-25&1\\0&0&1&5&0\\4&-16&-19&-86&15\end{bmatrix}$$

## Hint

Form $\lambda I-A$, expand the determinant to get the characteristic polynomial, factor it, and for each eigenvalue row-reduce $\lambda I-A$ to read off a basis of the null space.

## Solution

Expanding $\det(\lambda I-A)$ gives the characteristic polynomial

$$p(\lambda)=\lambda^5-7\lambda^4+19\lambda^3-25\lambda^2+16\lambda-4=(\lambda-1)^3(\lambda-2)^2.$$

So the eigenvalues are $\lambda=1$ (algebraic multiplicity $3$) and $\lambda=2$ (algebraic multiplicity $2$).

For $\lambda=1$, row-reducing $A-I$ gives

$$\begin{bmatrix}1&0&0&0&1\\0&1&0&0&0\\0&0&1&0&4\\0&0&0&1&-1\\0&0&0&0&0\end{bmatrix},$$

so $x_1=-x_5$, $x_2=0$, $x_3=-4x_5$, $x_4=x_5$. With $x_5=1$:

$$\left\{\begin{bmatrix}-1\\0\\-4\\1\\1\end{bmatrix}\right\}.$$

For $\lambda=2$, row-reducing $A-2I$ gives

$$\begin{bmatrix}1&0&0&0&31/16\\0&1&0&0&1/8\\0&0&1&0&3/4\\0&0&0&1&-1/4\\0&0&0&0&0\end{bmatrix},$$

so $x_1=-\tfrac{31}{16}x_5$, $x_2=-\tfrac18x_5$, $x_3=-\tfrac34x_5$, $x_4=\tfrac14x_5$. With $x_5=16$:

$$\left\{\begin{bmatrix}-31\\-2\\-12\\4\\16\end{bmatrix}\right\}.$$
