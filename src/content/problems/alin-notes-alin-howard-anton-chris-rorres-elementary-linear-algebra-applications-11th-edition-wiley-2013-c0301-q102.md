---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q102.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11–14, find the geometric and algebraic multiplicity of each eigenvalue of the matrix $A$, and determine whether $A$ is diagonalizable. If $A$ is diagonalizable, then find a matrix $P$ that diagonalizes $A$, and find $P^{-1}AP$.

13. $A=\begin{bmatrix}0&0&0\\0&0&0\\3&0&1\end{bmatrix}$

## Hint

The matrix has rank $1$, which makes $\lambda=0$ easy to analyze. Compare geometric and algebraic multiplicities.

## Solution

Expanding the characteristic determinant along the first row,
$$\det(\lambda I-A)=\begin{vmatrix}\lambda&0&0\\0&\lambda&0\\-3&0&\lambda-1\end{vmatrix}=\lambda^2(\lambda-1).$$
So $\lambda=0$ has algebraic multiplicity $2$, and $\lambda=1$ has algebraic multiplicity $1$.

Since $\text{rank}(A)=1$ (the only nonzero row is $[3,0,1]$), the geometric multiplicity of $\lambda=0$ is $3-1=2$.

For $\lambda=1$,
$$A-I=\begin{bmatrix}-1&0&0\\0&-1&0\\3&0&0\end{bmatrix}$$
has rank $2$, so the geometric multiplicity of $\lambda=1$ is $3-2=1$.

Both geometric multiplicities equal the algebraic multiplicities, so $A$ is diagonalizable. Eigenvectors are $\begin{bmatrix}0\\1\\0\end{bmatrix}$ and $\begin{bmatrix}-1\\0\\3\end{bmatrix}$ for $\lambda=0$, and $\begin{bmatrix}0\\0\\1\end{bmatrix}$ for $\lambda=1$. With
$$P=\begin{bmatrix}0&-1&0\\1&0&0\\0&3&1\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}0&1&0\\-1&0&0\\3&0&1\end{bmatrix},$$
we get
$$P^{-1}AP=\begin{bmatrix}0&0&0\\0&0&0\\0&0&1\end{bmatrix}.$$
