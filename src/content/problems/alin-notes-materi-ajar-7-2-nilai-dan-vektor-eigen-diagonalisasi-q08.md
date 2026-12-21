---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 8
question_label: "Contoh: matriks dapat didiagonalikan"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 18)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Item b prints the characteristic polynomial lambda^4 + 6 lambda^3 + 11 lambda^2 - 6 lambda = 0, but the stated eigenvalues 0, 1, 2, 3 belong to lambda^4 - 6 lambda^3 + 11 lambda^2 - 6 lambda = lambda(lambda-1)(lambda-2)(lambda-3)."
---

## Problem

Contoh: Matriks dapat didiagonalikan

Tentukan apakah masing-masing matriks berikut dapat didiagonalkan.

a. Diberikan

$$A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 4 & -17 & 8 \end{pmatrix}.$$

b. Matriks $B$ memiliki persamaan karakteristik $\lambda^4 + 6\lambda^3 + 11\lambda^2 - 6\lambda = 0$.

c. Matriks $C$ memiliki persamaan karakteristik $(5-\lambda)^4(2-\lambda)^3 = 0$.

## Hint

An $n \times n$ matrix with $n$ distinct eigenvalues is diagonalizable. When an eigenvalue repeats, compare its geometric multiplicity, the dimension of its eigenspace, with its algebraic multiplicity, the power of the factor in the characteristic polynomial.

## Solution

a. Using the characteristic equation $\det(A - \lambda I) = 0$,

$$\det\begin{pmatrix} -\lambda & 1 & 0 \\ 0 & -\lambda & 1 \\ 4 & -17 & 8-\lambda \end{pmatrix} = -\lambda^3 + 8\lambda^2 - 17\lambda + 4 = -(\lambda - 4)(\lambda^2 - 4\lambda + 1),$$

so the eigenvalues are

$$\lambda = 4, \qquad \lambda = 2 + \sqrt{3}, \qquad \lambda = 2 - \sqrt{3}.$$

There are three distinct eigenvalues for a $3 \times 3$ matrix, so by Theorem 7.6 $A$ dapat didiagonalkan.

b. As printed, $\lambda^4 + 6\lambda^3 + 11\lambda^2 - 6\lambda = \lambda(\lambda^3 + 6\lambda^2 + 11\lambda - 6)$ does not have $1$, $2$, $3$ as roots. Indeed $\lambda = 1$ gives $12 \neq 0$. The polynomial whose roots are $0, 1, 2, 3$ is

$$\lambda(\lambda-1)(\lambda-2)(\lambda-3) = \lambda^4 - 6\lambda^3 + 11\lambda^2 - 6\lambda,$$

so the printed coefficient $+6$ should be $-6$. With that corrected polynomial, $B$ has four distinct eigenvalues and is diagonalizable. With the polynomial exactly as printed, the cubic factor has one real root and a complex pair, so $B$ would have only two real eigenvalues and would not be diagonalizable over $R$.

[Verification Note: the printed eigenvalues $\lambda = 0, 1, 2, 3$ correspond to $\lambda^4 - 6\lambda^3 + 11\lambda^2 - 6\lambda = 0$, not to the printed $\lambda^4 + 6\lambda^3 + 11\lambda^2 - 6\lambda = 0$.]

c. The factor $(5-\lambda)^4$ gives algebraic multiplicity $4$ for $\lambda = 5$, and $(2-\lambda)^3$ gives algebraic multiplicity $3$ for $\lambda = 2$. The matrix is $7 \times 7$ since $4 + 3 = 7$. The geometric multiplicity never exceeds the algebraic multiplicity, and a matrix is diagonalizable if and only if the two are equal for every eigenvalue (Theorem 7.4 on the multiplicities). Hence $C$ is diagonalizable exactly when

$$\dim(E_5) = 4 \quad \text{dan} \quad \dim(E_2) = 3,$$

which is what the slide states.
