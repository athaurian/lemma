---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q33.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 357 / book p. 343)"
rubric_files: []
has_diagram: false
---

## Problem

In advanced linear algebra, one proves the Cayley-Hamilton Theorem, which states that a square matrix $A$ satisfies its characteristic equation, that is, if
$$c_0 + c_1\lambda + c_2\lambda^2 + \cdots + c_{n-1}\lambda^{n-1} + \lambda^n = 0$$
is the characteristic equation of $A$, then
$$c_0I + c_1A + c_2A^2 + \cdots + c_{n-1}A^{n-1} + A^n = 0.$$
Verify this result for

(a) $A = \begin{bmatrix} 3 & 6 \\ 1 & 2 \end{bmatrix}$

(b) $A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & -3 & 3 \end{bmatrix}$

## Hint

Compute the characteristic polynomial, substitute $A$ for $\lambda$ and $I$ for the constant term, and simplify using the powers of $A$.

## Solution

(a) The characteristic polynomial is
$$p(\lambda) = \det(\lambda I - A) = \lambda^2 - 5\lambda = 0,$$
so $c_0 = 0$ and $c_1 = -5$. Since
$$A^2 = \begin{bmatrix} 15 & 30 \\ 5 & 10 \end{bmatrix} = 5A,$$
we get $A^2 - 5A = 0$, as the theorem predicts.

(b) The characteristic polynomial is
$$p(\lambda) = \det(\lambda I - A) = \lambda^3 - 3\lambda^2 + 3\lambda - 1 = (\lambda - 1)^3,$$
so $c_0 = -1$, $c_1 = 3$, $c_2 = -3$. The powers are
$$A^2 = \begin{bmatrix} 0 & 0 & 1 \\ 1 & -3 & 3 \\ 3 & -8 & 6 \end{bmatrix}, \qquad A^3 = \begin{bmatrix} 1 & -3 & 3 \\ 3 & -8 & 6 \\ 6 & -15 & 10 \end{bmatrix}.$$
Then
$$A^3 - 3A^2 + 3A - I = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$
which confirms $c_0I + c_1A + c_2A^2 + A^3 = 0$. Equivalently $p(A) = (A - I)^3 = 0$.
