---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 315 / book p. 301)"
rubric_files: []
has_diagram: false
---

## Problem

The eigenvectors that we have been studying are sometimes called right eigenvectors to distinguish them from left eigenvectors, which are $n\times 1$ column matrices $x$ that satisfy the equation $x^TA=\mu x^T$ for some scalar $\mu$. For a given matrix $A$, how are the right eigenvectors and their corresponding eigenvalues related to the left eigenvectors and their corresponding eigenvalues?

## Hint

Transpose the equation $x^TA=\mu x^T$.

## Solution

A column vector $x$ is a left eigenvector of $A$ with eigenvalue $\mu$ exactly when

$$x^TA=\mu x^T.$$

Transposing both sides gives

$$A^Tx=\mu x,$$

because $(x^TA)^T=A^Tx$ and $(\mu x^T)^T=\mu x$. This is precisely the statement that $x$ is a right eigenvector of $A^T$ with eigenvalue $\mu$.

So the left eigenvectors of $A$ (with their eigenvalues) are exactly the right eigenvectors of $A^T$ (with the same eigenvalues). Moreover $A$ and $A^T$ have the same characteristic polynomial, since

$$\det(\lambda I-A)=\det\bigl((\lambda I-A)^T\bigr)=\det(\lambda I-A^T),$$

so the eigenvalue sets of $A$ and $A^T$ coincide. The eigenvectors, however, need not coincide: for $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ the right eigenvectors for $\lambda=0$ span $\begin{bmatrix}1\\0\end{bmatrix}$, while for $A^T=\begin{bmatrix}0&0\\1&0\end{bmatrix}$ they span $\begin{bmatrix}0\\1\end{bmatrix}$.
