---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, show that $A$ and $B$ are not similar matrices.

3. $A=\begin{bmatrix}1&2&3\\0&1&2\\0&0&1\end{bmatrix}$, $B=\begin{bmatrix}1&2&0\\1/2&1&0\\0&0&1\end{bmatrix}$

## Hint

Similar matrices have equal determinants. Compute each determinant, using the triangular form of $A$.

## Solution

Similar matrices have the same determinant, because $\det(P^{-1}AP)=\det(A)$ for every invertible $P$.

The matrix $A$ is upper triangular, so its determinant is the product of its diagonal entries:
$$\det A=1\cdot 1\cdot 1=1.$$
Expanding $\det B$ along the third row (or using the block form) gives
$$\det B=1\cdot\left(1\cdot 1-2\cdot\tfrac12\right)=1-1=0.$$
Since $1\ne 0$, the matrices $A$ and $B$ are not similar. Equivalently, the eigenvalues of $A$ are all $1$, whereas $B$ has eigenvalues $1$, $2$ and $0$.
