---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q121.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 30–33, find the standard matrix $A$ for the given linear operator, and determine whether that matrix is diagonalizable. If diagonalizable, find a matrix $P$ that diagonalizes $A$.

32. $T(x_1,x_2,x_3)=(8x_1+3x_2-4x_3,\,-3x_1+x_2+3x_3,\,4x_1+3x_2)$

## Hint

The standard matrix has columns $T(\mathbf{e}_1)$, $T(\mathbf{e}_2)$, $T(\mathbf{e}_3)$. Compare the geometric and algebraic multiplicity of each eigenvalue.

## Solution

The standard matrix is
$$A=\begin{bmatrix}8&3&-4\\-3&1&3\\4&3&0\end{bmatrix}.$$
Its characteristic polynomial is
$$\det(\lambda I-A)=-(\lambda-4)^2(\lambda-1),$$
so the eigenvalues are $\lambda=4$ (algebraic multiplicity $2$) and $\lambda=1$ (algebraic multiplicity $1$).

For $\lambda=4$:
$$A-4I=\begin{bmatrix}4&3&-4\\-3&-3&3\\4&3&-4\end{bmatrix}$$
has rank $2$, so the geometric multiplicity of $4$ is $3-2=1$, which is less than its algebraic multiplicity $2$.

For $\lambda=1$:
$$A-I=\begin{bmatrix}7&3&-4\\-3&0&3\\4&3&-1\end{bmatrix}$$
has rank $2$, so its geometric multiplicity is $1$.

Since $A$ has only $1+1=2$ linearly independent eigenvectors, it is not diagonalizable, and no matrix $P$ with $P^{-1}AP$ diagonal exists. (Eigenvectors are $\begin{bmatrix}1\\0\\1\end{bmatrix}$ for $\lambda=4$ and $\begin{bmatrix}1\\-1\\1\end{bmatrix}$ for $\lambda=1$.)
