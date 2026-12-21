---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 315 / book p. 301)"
rubric_files: []
has_diagram: false
---

## Problem

38. (a) Prove that if $A$ is a square matrix, then $A$ and $A^T$ have the same eigenvalues. [Hint: Look at the characteristic equation $\det(\lambda I-A)=0$.]

(b) Show that $A$ and $A^T$ need not have the same eigenspaces. [Hint: Use the result in Exercise 30 to find a $2\times 2$ matrix for which $A$ and $A^T$ have different eigenspaces.]

## Hint

For (a) use $\det(M)=\det(M^T)$ with $M=\lambda I-A$. For (b) try a simple $2\times 2$ matrix with a repeated or zero eigenvalue.

## Solution

(a) Since $(\lambda I-A)^T=\lambda I-A^T$ and a matrix and its transpose have the same determinant,

$$\det(\lambda I-A)=\det\bigl((\lambda I-A)^T\bigr)=\det(\lambda I-A^T).$$

Thus $A$ and $A^T$ have the same characteristic polynomial, hence the same eigenvalues (the roots of that polynomial).

(b) Let

$$A=\begin{bmatrix}0&1\\0&0\end{bmatrix},\qquad A^T=\begin{bmatrix}0&0\\1&0\end{bmatrix}.$$

Both have the single eigenvalue $\lambda=0$ (their characteristic polynomial is $\lambda^2$), so their eigenvalue sets are equal. But

$$A-0I=\begin{bmatrix}0&1\\0&0\end{bmatrix}\implies x_2=0,$$ so the eigenspace of $A$ for $\lambda=0$ is $\operatorname{span}\left\{\begin{bmatrix}1\\0\end{bmatrix}\right\}$, while

$$A^T-0I=\begin{bmatrix}0&0\\1&0\end{bmatrix}\implies x_1=0,$$ so the eigenspace of $A^T$ for $\lambda=0$ is $\operatorname{span}\left\{\begin{bmatrix}0\\1\end{bmatrix}\right\}$. These eigenspaces are different.
