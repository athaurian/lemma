---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q120.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 30–33, find the standard matrix $A$ for the given linear operator, and determine whether that matrix is diagonalizable. If diagonalizable, find a matrix $P$ that diagonalizes $A$.

31. $T(x_1,x_2)=(-x_2,\,-x_1)$

## Hint

Build $A$ from $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$, then find its eigenvalues and eigenvectors.

## Solution

Since $T(1,0)=(0,-1)$ and $T(0,1)=(-1,0)$, the standard matrix is
$$A=\begin{bmatrix}0&-1\\-1&0\end{bmatrix}.$$
Its characteristic polynomial is
$$\det(\lambda I-A)=\begin{vmatrix}\lambda&1\\1&\lambda\end{vmatrix}=\lambda^2-1=(\lambda-1)(\lambda+1),$$
so the eigenvalues are $1$ and $-1$, distinct. Hence $A$ is diagonalizable.

For $\lambda=1$: $(A-I)\mathbf{x}=\begin{bmatrix}-1&-1\\-1&-1\end{bmatrix}\mathbf{x}=0$ gives $\mathbf{v}_1=\begin{bmatrix}1\\-1\end{bmatrix}$.

For $\lambda=-1$: $(A+I)\mathbf{x}=\begin{bmatrix}1&-1\\-1&1\end{bmatrix}\mathbf{x}=0$ gives $\mathbf{v}_2=\begin{bmatrix}1\\1\end{bmatrix}$.

Thus
$$P=\begin{bmatrix}1&1\\-1&1\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}\tfrac12&-\tfrac12\\[2pt]\tfrac12&\tfrac12\end{bmatrix},\qquad P^{-1}AP=\begin{bmatrix}1&0\\0&-1\end{bmatrix}.$$
