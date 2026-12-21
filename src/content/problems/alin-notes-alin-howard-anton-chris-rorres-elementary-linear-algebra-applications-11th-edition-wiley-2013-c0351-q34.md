---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 357 / book p. 343)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 28 of Section 5.1"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 315
has_diagram: false
---

## Problem

(a) Use Exercise 28 of Section 5.1 to establish the Cayley-Hamilton Theorem for $2 \times 2$ matrices.

(b) Prove the Cayley-Hamilton Theorem for $n \times n$ diagonalizable matrices.

## Hint

For (a) use that the characteristic equation of a $2 \times 2$ matrix is $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$ and verify the matrix identity directly. For (b) conjugate by the matrix that diagonalizes $A$.

## Solution

(a) Exercise 28 of Section 5.1 shows that the characteristic equation of a $2 \times 2$ matrix $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ is
$$\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0.$$
The Cayley-Hamilton statement is then
$$A^2 - \operatorname{tr}(A)A + \det(A)I = 0.$$
Since $\operatorname{tr}(A) = a + d$ and $\det(A) = ad - bc$, and
$$A^2 = \begin{bmatrix} a^2 + bc & ab + bd \\ ac + cd & bc + d^2 \end{bmatrix},$$
every entry of $A^2 - (a+d)A + (ad-bc)I$ vanishes. The diagonal entries are
$$a^2 + bc - (a+d)a + ad - bc = 0, \qquad bc + d^2 - (a+d)d + ad - bc = 0,$$
and the off-diagonal entries are
$$ab + bd - (a+d)b = b(a+d) - (a+d)b = 0, \qquad ac + cd - (a+d)c = c(a+d) - (a+d)c = 0.$$
So the matrix is the zero matrix.

(b) Let $A$ be $n \times n$ diagonalizable, say $A = PDP^{-1}$ where $D = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$. Let
$$p(\lambda) = c_0 + c_1\lambda + \cdots + c_{n-1}\lambda^{n-1} + \lambda^n$$
be its characteristic polynomial. Since $A^k = PD^kP^{-1}$ for every $k$,
$$p(A) = c_0I + c_1A + \cdots + A^n = P\left(c_0I + c_1D + \cdots + D^n\right)P^{-1}.$$
The diagonal entries of the middle factor are $p(\lambda_i)$. Each $\lambda_i$ is an eigenvalue of $A$ and hence a root of the characteristic polynomial, so $p(\lambda_i) = 0$ for all $i$. Therefore the middle factor is the zero matrix and $p(A) = 0$.
