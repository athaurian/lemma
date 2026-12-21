---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q100.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11–14, find the geometric and algebraic multiplicity of each eigenvalue of the matrix $A$, and determine whether $A$ is diagonalizable. If $A$ is diagonalizable, then find a matrix $P$ that diagonalizes $A$, and find $P^{-1}AP$.

11. $A=\begin{bmatrix}-1&4&-2\\-3&4&0\\-3&1&3\end{bmatrix}$

## Hint

The algebraic multiplicity is the multiplicity of $\lambda$ as a root of the characteristic polynomial, and the geometric multiplicity is $3-\text{rank}(\lambda I-A)$.

## Solution

Compute the characteristic polynomial:
$$\det(\lambda I-A)=\begin{vmatrix}\lambda+1&-4&2\\3&\lambda-4&0\\3&-1&\lambda-3\end{vmatrix}=\lambda^3-6\lambda^2+11\lambda-6=(\lambda-1)(\lambda-2)(\lambda-3).$$
The eigenvalues are $1$, $2$ and $3$, each with algebraic multiplicity $1$.

Eigenvectors:
- For $\lambda=1$, $(A-I)\mathbf{x}=0$ gives $\mathbf{x}=t\begin{bmatrix}1\\1\\1\end{bmatrix}$.
- For $\lambda=2$, $(A-2I)\mathbf{x}=0$ gives $\mathbf{x}=t\begin{bmatrix}2\\3\\3\end{bmatrix}$.
- For $\lambda=3$, $(A-3I)\mathbf{x}=0$ gives $\mathbf{x}=t\begin{bmatrix}1\\3\\4\end{bmatrix}$.

Each eigenspace has dimension $1$, so the geometric multiplicity equals the algebraic multiplicity for every eigenvalue, and $A$ is diagonalizable. With
$$P=\begin{bmatrix}1&2&1\\1&3&3\\1&3&4\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}3&-5&3\\-1&3&-2\\0&-1&1\end{bmatrix},$$
we obtain
$$P^{-1}AP=\begin{bmatrix}1&0&0\\0&2&0\\0&0&3\end{bmatrix}.$$
