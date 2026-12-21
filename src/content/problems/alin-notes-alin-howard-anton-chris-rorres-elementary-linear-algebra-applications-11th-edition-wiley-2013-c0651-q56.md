---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "determinants"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 696 / book p. 682)"
rubric_files: []
---

## Problem

Find the characteristic polynomial of a general Leslie matrix given by Equation (4).

## Hint

Expand $\det(\lambda I-L)$ along the last row and use induction.

## Solution

The Leslie matrix is
$$L=\begin{bmatrix} a_1 & a_2 & a_3 & \cdots & a_{n-1} & a_n \\ b_1 & 0 & 0 & \cdots & 0 & 0 \\ 0 & b_2 & 0 & \cdots & 0 & 0 \\ \vdots & & & & & \vdots \\ 0 & 0 & 0 & \cdots & b_{n-1} & 0 \end{bmatrix}.$$
Let $p_n(\lambda)=\det(\lambda I_n-L)$. Expanding along the last row $(0,\ldots,0,-b_{n-1},\lambda)$ gives the recursion
$$p_n(\lambda)=\lambda\, p_{n-1}(\lambda)-a_n\, b_1b_2\cdots b_{n-1}, \qquad p_1(\lambda)=\lambda-a_1.$$
Indeed, the cofactor of $\lambda$ is exactly $p_{n-1}(\lambda)$ (the leading $(n-1)\times(n-1)$ block), and the cofactor of $-b_{n-1}$ is $-(-1)^{n+n-2}\det(N)$, where $N$ is obtained by deleting row $n$ and column $n-1$. Expanding $N$ repeatedly along its first row (which contains $-a_1$, and where the last column is the only nonzero non-diagonal entry) leaves $\det(N)=(-1)^{n-2}a_n b_1b_2\cdots b_{n-2}$, so the second term is $-a_nb_1\cdots b_{n-1}$.

By induction on $n$,
$$p_n(\lambda)=\lambda^{n}-a_1\lambda^{n-1}-a_2b_1\lambda^{n-2}-a_3b_1b_2\lambda^{n-3}-\cdots-a_nb_1b_2\cdots b_{n-1}.$$
Equivalently $p_n(\lambda)=\lambda^{n}(1-q(\lambda))$ with $q(\lambda)=\frac{a_1}{\lambda}+\frac{a_2b_1}{\lambda^{2}}+\cdots+\frac{a_nb_1\cdots b_{n-1}}{\lambda^{n}}$.
