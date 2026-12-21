---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q96.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, find a matrix $P$ that diagonalizes $A$, and check your work by computing $P^{-1}AP$.

7. $A=\begin{bmatrix}2&0&-2\\0&3&0\\0&0&3\end{bmatrix}$

## Hint

Expand the characteristic determinant along the first row or column, and find a basis of each eigenspace, remembering that a repeated eigenvalue may have a full eigenspace.

## Solution

Because $A$ is block triangular,
$$\det(\lambda I-A)=\begin{vmatrix}\lambda-2&0&2\\0&\lambda-3&0\\0&0&\lambda-3\end{vmatrix}=(\lambda-2)(\lambda-3)^2.$$
The eigenvalues are $\lambda=2$ (algebraic multiplicity $1$) and $\lambda=3$ (algebraic multiplicity $2$).

For $\lambda=2$:
$$(A-2I)\mathbf{x}=\begin{bmatrix}0&0&-2\\0&1&0\\0&0&1\end{bmatrix}\mathbf{x}=0 \implies x_2=x_3=0,$$
so $\mathbf{v}_1=\begin{bmatrix}1\\0\\0\end{bmatrix}$.

For $\lambda=3$:
$$(A-3I)\mathbf{x}=\begin{bmatrix}-1&0&-2\\0&0&0\\0&0&0\end{bmatrix}\mathbf{x}=0 \implies x_1+2x_3=0,$$
so take $\mathbf{v}_2=\begin{bmatrix}0\\1\\0\end{bmatrix}$ and $\mathbf{v}_3=\begin{bmatrix}-2\\0\\1\end{bmatrix}$. The geometric multiplicity of $3$ is $2$, equal to its algebraic multiplicity.

With
$$P=\begin{bmatrix}1&0&-2\\0&1&0\\0&0&1\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}1&0&2\\0&1&0\\0&0&1\end{bmatrix},$$
we get
$$P^{-1}AP=\begin{bmatrix}2&0&0\\0&3&0\\0&0&3\end{bmatrix}.$$
Indeed $AP=PD$: the first column is $A\begin{bmatrix}1\\0\\0\end{bmatrix}=\begin{bmatrix}2\\0\\0\end{bmatrix}=2\mathbf{v}_1$, the second is $3\mathbf{v}_2$, and the third is $A\begin{bmatrix}-2\\0\\1\end{bmatrix}=\begin{bmatrix}-6\\0\\3\end{bmatrix}=3\mathbf{v}_3$.
