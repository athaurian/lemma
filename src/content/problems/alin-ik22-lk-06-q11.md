---
id: "alin-ik22-lk-06-q11"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 11
language: "id"
question_label: "11"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-06-q11.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan persamaan karakteristik matriks $A$: $\lambda(\lambda-1)^4 (\lambda-4)^4 = 0$.

a. Tentukan ordo matriks $A$.
b. Apakah $A$ mempunyai inverse? Jelaskan.
c. Jika $A$ tidak dapat didiagonalkan, tentukan salah satu kemungkinan multiplisitas geometri nilai-nilai eigennya.

## Hint

The order is the degree of the characteristic polynomial, and $\det(A)$ is its value at $\lambda = 0$ up to sign. For (c) use $1 \le \operatorname{gm} \le \operatorname{am}$.

## Solution

a. The characteristic polynomial has degree $1 + 4 + 4 = 9$, so $A$ is a $9 \times 9$ matrix.

b. No. $\lambda = 0$ is a root of the characteristic polynomial, so $0$ is an eigenvalue of $A$. The determinant is the product of the eigenvalues counted with multiplicity, hence $\det(A) = 0$, and $A$ has no inverse.

c. The algebraic multiplicities are $\operatorname{am}(0) = 1$, $\operatorname{am}(1) = 4$ and $\operatorname{am}(4) = 4$. Since always $1 \le \operatorname{gm}(k) \le \operatorname{am}(k)$, we have $\operatorname{gm}(0) = 1$ and $\operatorname{gm}(1), \operatorname{gm}(4) \in \{1,2,3,4\}$. The matrix is not diagonalizable exactly when $\operatorname{gm}(1) < 4$ or $\operatorname{gm}(4) < 4$. One possibility is

$$\operatorname{gm}(0) = 1, \qquad \operatorname{gm}(1) = 1, \qquad \operatorname{gm}(4) = 4.$$

Many other combinations are possible, for example $\operatorname{gm}(1) = 2$ and $\operatorname{gm}(4) = 3$.
