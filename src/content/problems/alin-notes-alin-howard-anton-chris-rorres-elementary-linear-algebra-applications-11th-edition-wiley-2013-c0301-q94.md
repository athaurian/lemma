---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q94.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, find a matrix $P$ that diagonalizes $A$, and check your work by computing $P^{-1}AP$.

5. $A=\begin{bmatrix}1&0\\6&-1\end{bmatrix}$

## Hint

Find the eigenvalues from $\det(\lambda I-A)=0$, then find an eigenvector for each eigenvalue and use them as the columns of $P$.

## Solution

The characteristic polynomial is
$$\det(\lambda I-A)=\det\begin{bmatrix}\lambda-1&0\\-6&\lambda+1\end{bmatrix}=(\lambda-1)(\lambda+1),$$
so the eigenvalues are $\lambda_1=1$ and $\lambda_2=-1$.

For $\lambda_1=1$, solve $(A-I)\mathbf{x}=0$:
$$\begin{bmatrix}0&0\\6&-2\end{bmatrix}\mathbf{x}=0 \implies 6x_1-2x_2=0 \implies x_2=3x_1,$$
so take $\mathbf{v}_1=\begin{bmatrix}1\\3\end{bmatrix}$.

For $\lambda_2=-1$, solve $(A+I)\mathbf{x}=0$:
$$\begin{bmatrix}2&0\\6&0\end{bmatrix}\mathbf{x}=0 \implies x_1=0,$$
so take $\mathbf{v}_2=\begin{bmatrix}0\\1\end{bmatrix}$.

Thus
$$P=\begin{bmatrix}1&0\\3&1\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}1&0\\-3&1\end{bmatrix},$$
and
$$P^{-1}AP=\begin{bmatrix}1&0\\-3&1\end{bmatrix}\begin{bmatrix}1&0\\6&-1\end{bmatrix}\begin{bmatrix}1&0\\3&1\end{bmatrix}=\begin{bmatrix}1&0\\0&-1\end{bmatrix}.$$
This confirms that $P$ diagonalizes $A$.
