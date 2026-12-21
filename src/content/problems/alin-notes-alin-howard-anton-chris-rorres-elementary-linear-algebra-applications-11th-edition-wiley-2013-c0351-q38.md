---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF pp. 357-358 / book pp. 343-344)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 37 of Section 5.1"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 315
has_diagram: false
---

## Problem

(a) It was shown in Exercise 37 of Section 5.1 that if $A$ is an $n \times n$ matrix, then the coefficient of $\lambda^n$ in the characteristic polynomial of $A$ is 1. (A polynomial with this property is called monic.) Show that the matrix
$$\begin{bmatrix} 0 & 0 & 0 & \cdots & 0 & -c_0 \\ 1 & 0 & 0 & \cdots & 0 & -c_1 \\ 0 & 1 & 0 & \cdots & 0 & -c_2 \\ \vdots & \vdots & \vdots & & \vdots & \vdots \\ 0 & 0 & 0 & \cdots & 1 & -c_{n-1} \end{bmatrix}$$
has characteristic polynomial
$$p(\lambda) = c_0 + c_1\lambda + \cdots + c_{n-1}\lambda^{n-1} + \lambda^n.$$
This shows that every monic polynomial is the characteristic polynomial of some matrix. The matrix in this example is called the companion matrix of $p(\lambda)$. [Hint: Evaluate all determinants in the problem by adding a multiple of the second row to the first to introduce a zero at the top of the first column, and then expanding by cofactors along the first column.]

(b) Find a matrix with characteristic polynomial
$$p(\lambda) = 1 - 2\lambda + \lambda^2 + 3\lambda^3 + \lambda^4.$$

## Hint

For (a) expand $\det(\lambda I - C)$ along its first row and use induction on $n$. For (b) read off $c_0, c_1, c_2, c_3$ and build the companion matrix.

## Solution

(a) Let $C_n$ be the companion matrix displayed and let
$$q_n(\lambda) = \det(\lambda I - C_n) = \begin{vmatrix} \lambda & 0 & \cdots & 0 & c_0 \\ -1 & \lambda & \cdots & 0 & c_1 \\ 0 & -1 & \ddots & & c_2 \\ \vdots & & \ddots & \lambda & \vdots \\ 0 & \cdots & 0 & -1 & \lambda + c_{n-1} \end{vmatrix}.$$
Expanding along the first row, the only nonzero terms are the entry $\lambda$ at position $(1,1)$ and the entry $c_0$ at position $(1,n)$:
$$q_n = \lambda \det(\lambda I - C_{n-1}) + (-1)^{1+n}c_0 \det(M),$$
where $C_{n-1}$ is the companion matrix of $c_1, \ldots, c_{n-1}$ and $M$ is the $(n-1) \times (n-1)$ matrix obtained by deleting row $1$ and column $n$. This $M$ is upper triangular with every diagonal entry equal to $-1$, so $\det(M) = (-1)^{n-1}$. Since $(-1)^{1+n}(-1)^{n-1} = (-1)^{2n} = 1$,
$$q_n = \lambda q_{n-1} + c_0.$$
Applying this recursion with $q_1 = \lambda + c_{n-1}$ for the final $1 \times 1$ block,
$$q_n = \lambda q_{n-1} + c_0 = \lambda(\lambda q_{n-2} + c_1) + c_0 = \cdots = \lambda^n + c_{n-1}\lambda^{n-1} + \cdots + c_1\lambda + c_0.$$
Hence $p(\lambda) = c_0 + c_1\lambda + \cdots + c_{n-1}\lambda^{n-1} + \lambda^n$.

(b) Here $c_0 = 1$, $c_1 = -2$, $c_2 = 1$, and $c_3 = 3$, so the companion matrix is
$$\begin{bmatrix} 0 & 0 & 0 & -1 \\ 1 & 0 & 0 & 2 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & -3 \end{bmatrix}.$$
