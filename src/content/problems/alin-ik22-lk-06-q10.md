---
id: "alin-ik22-lk-06-q10"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 10
language: "id"
question_label: "10"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-06-q10.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 4)"
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks $A = \begin{bmatrix} -1 & 7 & -1 \\ 0 & 2 & 0 \\ 0 & 4 & -2 \end{bmatrix}$

a. Tentukan multiplisitas geometri dan multiplisitas aljabar dari masing-masing nilai eigen matriks tersebut.
b. Apakah matriks $A$ di atas dapat didiagonalkan? Jika bisa, tentukan matriks $P$ dan $D$ nya. Jika tidak bisa, jelaskan alasannya.
c. Tentukan basis $R^3$ yang terdiri atas vektor-vektor eigen dari $A$.

## Hint

Expand $\det(A - \lambda I)$ along the first column. Once the eigenvalues are known, compute a basis of each null space and use those vectors as the columns of $P$.

## Solution

a. Expanding along the first column,

$$p(\lambda) = \det(A - \lambda I) = (-1-\lambda)((2-\lambda)(-2-\lambda)) = -(\lambda+1)(\lambda-2)(\lambda+2).$$

The eigenvalues are $\lambda = -1$, $\lambda = 2$ and $\lambda = -2$, each with algebraic multiplicity $1$. The eigenvalues are distinct, so each eigenspace has dimension $1$ and each geometric multiplicity is $1$ as well.

b. Yes, $A$ is diagonalizable, because it has $3$ distinct eigenvalues, hence $3$ linearly independent eigenvectors. Computing them:

- $\lambda = -1$: $A + I = \begin{bmatrix} 0 & 7 & -1 \\ 0 & 3 & 0 \\ 0 & 4 & -1 \end{bmatrix}$ gives $x_2 = 0$ and $x_3 = 0$, so $v_1 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$.
- $\lambda = 2$: $A - 2I = \begin{bmatrix} -3 & 7 & -1 \\ 0 & 0 & 0 \\ 0 & 4 & -4 \end{bmatrix}$ gives $x_2 = x_3$ and $-3x_1 + 7x_2 - x_3 = 0$, hence $x_1 = 2x_2$, so $v_2 = \begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix}$.
- $\lambda = -2$: $A + 2I = \begin{bmatrix} 1 & 7 & -1 \\ 0 & 4 & 0 \\ 0 & 4 & 0 \end{bmatrix}$ gives $x_2 = 0$ and $x_1 = x_3$, so $v_3 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$.

With these columns,

$$P = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} -1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -2 \end{bmatrix}, \qquad P^{-1} A P = D.$$

c. The basis of $\mathbb{R}^3$ consisting of eigenvectors of $A$ is

$$\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} \right\}.$$
