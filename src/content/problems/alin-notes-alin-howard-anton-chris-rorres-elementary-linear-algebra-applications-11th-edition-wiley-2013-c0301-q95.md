---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q95.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, find a matrix $P$ that diagonalizes $A$, and check your work by computing $P^{-1}AP$.

6. $A=\begin{bmatrix}-14&12\\-20&17\end{bmatrix}$

## Hint

Compute the characteristic polynomial $\lambda^2-\text{tr}(A)\lambda+\det(A)$, then take eigenvectors as columns of $P$.

## Solution

Here $\text{tr}(A)=3$ and $\det(A)=(-14)(17)-12(-20)=-238+240=2$, so
$$\det(\lambda I-A)=\lambda^2-3\lambda+2=(\lambda-1)(\lambda-2).$$
The eigenvalues are $\lambda_1=1$ and $\lambda_2=2$.

For $\lambda_1=1$:
$$(A-I)\mathbf{x}=\begin{bmatrix}-15&12\\-20&16\end{bmatrix}\mathbf{x}=0 \implies 5x_1-4x_2=0 \implies \mathbf{v}_1=\begin{bmatrix}4\\5\end{bmatrix}.$$

For $\lambda_2=2$:
$$(A-2I)\mathbf{x}=\begin{bmatrix}-16&12\\-20&15\end{bmatrix}\mathbf{x}=0 \implies 4x_1-3x_2=0 \implies \mathbf{v}_2=\begin{bmatrix}3\\4\end{bmatrix}.$$

Take
$$P=\begin{bmatrix}4&3\\5&4\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}4&-3\\-5&4\end{bmatrix}.$$
Then
$$P^{-1}AP=\begin{bmatrix}4&-3\\-5&4\end{bmatrix}\begin{bmatrix}-14&12\\-20&17\end{bmatrix}\begin{bmatrix}4&3\\5&4\end{bmatrix}=\begin{bmatrix}1&0\\0&2\end{bmatrix},$$
which checks the diagonalization.
