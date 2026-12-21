---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q212"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 49
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q212.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

T1. Starting with the formula stated in Exercise T1 of Section 1.5, derive a formula for the inverse of the “block diagonal” matrix

$$\begin{bmatrix}D_1&0\\0&D_2\end{bmatrix}$$

in which $D_1$ and $D_2$ are invertible, and use your result to compute the inverse of the matrix

$$M=\begin{bmatrix}1.24&2.37&0&0\\3.08&-1.01&0&0\\0&0&2.76&4.92\\0&0&3.23&5.54\end{bmatrix}$$

## Hint

The formula from Exercise T1 of Section 1.5 is the partitioned-matrix inverse. Set $B=0$ and $C=0$ in it, so that it splits into two independent inverses.

## Solution

Exercise T1 of Section 1.5 gives the inverse of a partitioned matrix. With $B=0$ and $C=0$ (so $D-CA^{-1}B=D$), that formula reduces to
$$\begin{bmatrix}D_1&0\\0&D_2\end{bmatrix}^{-1}=\begin{bmatrix}D_1^{-1}&0\\0&D_2^{-1}\end{bmatrix}.$$
Equivalently, look for an inverse of the same block diagonal form $\begin{bmatrix}X&0\\0&W\end{bmatrix}$. The requirement

$$\begin{bmatrix}D_1&0\\0&D_2\end{bmatrix}\begin{bmatrix}X&0\\0&W\end{bmatrix}=\begin{bmatrix}I&0\\0&I\end{bmatrix}$$

forces $D_1X=I$ and $D_2W=I$, so $X=D_1^{-1}$ and $W=D_2^{-1}$.

For $M$, the two diagonal blocks are

$$D_1=\begin{bmatrix}1.24&2.37\\3.08&-1.01\end{bmatrix},\qquad D_2=\begin{bmatrix}2.76&4.92\\3.23&5.54\end{bmatrix}$$

For $D_1$, $\det(D_1)=(1.24)(-1.01)-(2.37)(3.08)=-8.552$, so

$$D_1^{-1}=\frac{1}{-8.552}\begin{bmatrix}-1.01&-2.37\\-3.08&1.24\end{bmatrix}=\begin{bmatrix}505/4276&1185/4276\\385/1069&-155/1069\end{bmatrix}\approx\begin{bmatrix}0.1181&0.2771\\0.3601&-0.1450\end{bmatrix}$$

For $D_2$, $\det(D_2)=(2.76)(5.54)-(4.92)(3.23)=-0.6012$, so

$$D_2^{-1}=\frac{1}{-0.6012}\begin{bmatrix}5.54&-4.92\\-3.23&2.76\end{bmatrix}=\begin{bmatrix}-13850/1503&4100/501\\8075/1503&-2300/501\end{bmatrix}\approx\begin{bmatrix}-9.2149&8.1836\\5.3726&-4.5908\end{bmatrix}$$

Therefore

$$M^{-1}=\begin{bmatrix}505/4276&1185/4276&0&0\\385/1069&-155/1069&0&0\\0&0&-13850/1503&4100/501\\0&0&8075/1503&-2300/501\end{bmatrix}\approx\begin{bmatrix}0.1181&0.2771&0&0\\0.3601&-0.1450&0&0\\0&0&-9.2149&8.1836\\0&0&5.3726&-4.5908\end{bmatrix}$$
