---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q122.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 30–33, find the standard matrix $A$ for the given linear operator, and determine whether that matrix is diagonalizable. If diagonalizable, find a matrix $P$ that diagonalizes $A$.

33. $T(x_1,x_2,x_3)=(3x_1,\,x_2,\,x_1-x_2)$

## Hint

Build the standard matrix column by column and compute its characteristic polynomial.

## Solution

The standard matrix is
$$A=\begin{bmatrix}3&0&0\\0&1&0\\1&-1&0\end{bmatrix}.$$
Since $A$ is block triangular,
$$\det(\lambda I-A)=(\lambda-3)(\lambda-1)\lambda,$$
so the eigenvalues are $3$, $1$ and $0$, all distinct. Hence $A$ is diagonalizable.

Eigenvectors:
- $\lambda=3$: $(A-3I)\mathbf{x}=0$ gives $\mathbf{v}_3=\begin{bmatrix}3\\0\\1\end{bmatrix}$.
- $\lambda=1$: $(A-I)\mathbf{x}=0$ gives $\mathbf{v}_1=\begin{bmatrix}0\\1\\-1\end{bmatrix}$.
- $\lambda=0$: $A\mathbf{x}=0$ gives $\mathbf{v}_0=\begin{bmatrix}0\\0\\1\end{bmatrix}$.

Thus
$$P=\begin{bmatrix}3&0&0\\0&1&0\\1&-1&1\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}\tfrac13&0&0\\[2pt]0&1&0\\[2pt]-\tfrac13&1&1\end{bmatrix},\qquad P^{-1}AP=\begin{bmatrix}3&0&0\\0&1&0\\0&0&0\end{bmatrix}.$$
