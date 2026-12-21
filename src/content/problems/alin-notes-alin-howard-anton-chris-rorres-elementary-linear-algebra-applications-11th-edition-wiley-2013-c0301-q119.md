---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q119.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 30–33, find the standard matrix $A$ for the given linear operator, and determine whether that matrix is diagonalizable. If diagonalizable, find a matrix $P$ that diagonalizes $A$.

30. $T(x_1,x_2)=(2x_1-x_2,\,x_1+x_2)$

## Hint

The standard matrix has columns $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$. Compute its characteristic polynomial and discriminant.

## Solution

Since $T(1,0)=(2,1)$ and $T(0,1)=(-1,1)$, the standard matrix is
$$A=\begin{bmatrix}2&-1\\1&1\end{bmatrix}.$$
Its characteristic polynomial is
$$\det(\lambda I-A)=\begin{vmatrix}\lambda-2&1\\-1&\lambda-1\end{vmatrix}=(\lambda-2)(\lambda-1)+1=\lambda^2-3\lambda+3.$$
The discriminant is $9-12=-3<0$, so the eigenvalues
$$\lambda=\frac{3\pm i\sqrt{3}}{2}$$
are nonreal. Therefore $A$ has no real eigenvalues and is not diagonalizable over $\mathbb{R}$, so no such matrix $P$ exists.
