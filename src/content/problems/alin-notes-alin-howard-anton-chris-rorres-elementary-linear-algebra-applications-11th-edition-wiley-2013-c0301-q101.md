---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q101.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11–14, find the geometric and algebraic multiplicity of each eigenvalue of the matrix $A$, and determine whether $A$ is diagonalizable. If $A$ is diagonalizable, then find a matrix $P$ that diagonalizes $A$, and find $P^{-1}AP$.

12. $A=\begin{bmatrix}19&-9&-6\\25&-11&-9\\17&-9&-4\end{bmatrix}$

## Hint

Find the characteristic polynomial, then compare, for each eigenvalue, its algebraic multiplicity with $3-\text{rank}(\lambda I-A)$.

## Solution

The characteristic polynomial is
$$\det(\lambda I-A)=(\lambda-2)(\lambda-1)^2,$$
so the eigenvalues are $\lambda=2$ (algebraic multiplicity $1$) and $\lambda=1$ (algebraic multiplicity $2$).

For $\lambda=2$, $\text{rank}(2I-A)=2$, so the geometric multiplicity is $3-2=1$.

For $\lambda=1$,
$$A-I=\begin{bmatrix}18&-9&-6\\25&-12&-9\\17&-9&-5\end{bmatrix},$$
which has rank $2$, so the geometric multiplicity is $3-2=1$.

Since the geometric multiplicity of $\lambda=1$ is $1$, while its algebraic multiplicity is $2$, the matrix does not have $3$ linearly independent eigenvectors. Therefore $A$ is not diagonalizable, and no matrix $P$ with $P^{-1}AP$ diagonal exists. (For reference, eigenvectors are $\begin{bmatrix}3\\3\\4\end{bmatrix}$ for $\lambda=2$ and $\begin{bmatrix}3\\4\\3\end{bmatrix}$ for $\lambda=1$.)
