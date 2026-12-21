---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.3, Exercise Set 10.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es103"
question_number: 10
question_label: "T2"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 565 / book p. 551)"
rubric_files: []
has_diagram: false
---

## Problem

T2. In this exercise, we determine a formula for calculating $A_n^{-1}$ from $D_k$ for $k = 0, 1, 2, 3, \ldots, n$, assuming that $D_0$ is defined to be 1.

(a) Use a computer to compute $A_k^{-1}$ for $k = 1, 2, 3, 4$, and 5.

(b) From your results in part (a), discover the conjecture that
$$A_n^{-1} = [\alpha_{ij}]$$
where $\alpha_{ij} = \alpha_{ji}$ and
$$\alpha_{ij} = (-1)^{i+j}\left(\frac{D_{n-j}D_{i-1}}{D_n}\right) \quad \text{for } i \le j.$$

(c) Use the result in part (b) to compute $A_7^{-1}$ and compare it to the result obtained using the computer.

## Hint

The pattern is clearest when each inverse is written over the common denominator $D_n$: the numerator in position $(i, j)$ with $i \le j$ is $(-1)^{i+j}$ times the product of the determinant of the leading block of size $i-1$ and the determinant of the trailing block of size $n-j$.

## Solution

The determinants are $D_0 = 1$, $D_1 = 4$, $D_2 = 15$, $D_3 = 56$, $D_4 = 209$, $D_5 = 780$, $D_6 = 2911$, $D_7 = 10864$.

(a) Computing with a computer,
$$A_1^{-1} = \left[\frac14\right], \qquad A_2^{-1} = \frac{1}{15}\begin{bmatrix} 4 & -1 \\ -1 & 4 \end{bmatrix}, \qquad A_3^{-1} = \frac{1}{56}\begin{bmatrix} 15 & -4 & 1 \\ -4 & 16 & -4 \\ 1 & -4 & 15 \end{bmatrix},$$
$$A_4^{-1} = \frac{1}{209}\begin{bmatrix} 56 & -15 & 4 & -1 \\ -15 & 60 & -16 & 4 \\ 4 & -16 & 60 & -15 \\ -1 & 4 & -15 & 56 \end{bmatrix}, \qquad A_5^{-1} = \frac{1}{780}\begin{bmatrix} 209 & -56 & 15 & -4 & 1 \\ -56 & 225 & -60 & 16 & -4 \\ 15 & -60 & 224 & -60 & 15 \\ -4 & 16 & -60 & 225 & -56 \\ 1 & -4 & 15 & -56 & 209 \end{bmatrix}.$$

(b) In each matrix, the entry in position $(i, j)$ with $i \le j$ equals
$$\alpha_{ij} = (-1)^{i+j}\frac{D_{n-j}D_{i-1}}{D_n},$$
and the matrix is symmetric, so $\alpha_{ji} = \alpha_{ij}$. For example, in $A_5^{-1}$ the $(2,4)$ entry is
$$(-1)^6\frac{D_{5-4}D_{1}}{D_5} = \frac{4 \cdot 4}{780} = \frac{4}{195},$$
which matches the computed matrix.

(c) With $n = 7$ and $D_7 = 10864$,
$$A_7^{-1} = \frac{1}{10864}\begin{bmatrix} 2911 & -780 & 209 & -56 & 15 & -4 & 1 \\ -780 & 3120 & -836 & 224 & -60 & 16 & -4 \\ 209 & -836 & 3135 & -840 & 225 & -60 & 15 \\ -56 & 224 & -840 & 3136 & -840 & 224 & -56 \\ 15 & -60 & 225 & -840 & 3135 & -836 & 209 \\ -4 & 16 & -60 & 224 & -836 & 3120 & -780 \\ 1 & -4 & 15 & -56 & 209 & -780 & 2911 \end{bmatrix},$$
which is exactly the inverse obtained by the computer.
