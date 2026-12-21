---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

28. Let
$$A=\begin{bmatrix}a&b\\c&d\end{bmatrix}.$$
Show that

(a) $A$ is diagonalizable if $(a-d)^2+4bc>0$.

(b) $A$ is not diagonalizable if $(a-d)^2+4bc<0$.

[Hint: See Exercise 29 of Section 5.1.]

## Hint

Compute the characteristic polynomial $\lambda^2-(a+d)\lambda+(ad-bc)$ and examine its discriminant.

## Solution

The characteristic polynomial of $A$ is
$$p(\lambda)=\det(\lambda I-A)=\lambda^2-(a+d)\lambda+(ad-bc),$$
whose discriminant is
$$\Delta=(a+d)^2-4(ad-bc)=a^2+2ad+d^2-4ad+4bc=(a-d)^2+4bc.$$

(a) If $\Delta>0$, then $p$ has two distinct real roots
$$\lambda_1=\frac{a+d+\sqrt{\Delta}}{2},\qquad \lambda_2=\frac{a+d-\sqrt{\Delta}}{2}.$$
Each eigenvalue has algebraic multiplicity $1$, so its eigenspace has dimension at least $1$ and at most $1$, hence exactly $1$. Picking a nonzero eigenvector for each eigenvalue gives two linearly independent eigenvectors, so $A$ is diagonalizable.

(b) If $\Delta<0$, then $p$ has no real roots, so $A$ has no real eigenvalues. If $A$ were diagonalizable over $\mathbb{R}$, we would have $A=PDP^{-1}$ with $D$ diagonal and real, and the diagonal entries of $D$ would be real eigenvalues of $A$, a contradiction. Hence $A$ is not diagonalizable.

(When $\Delta=0$ both outcomes are possible, for example $A=I$ is diagonalizable while $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ is not.)
