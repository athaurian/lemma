---
id: "alin-ik22-lk-06-q06"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 6
language: "id"
question_label: "6"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-06-q06.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagaimana mentukan nilai eigen

(a) matriks identitas $I$,
(b) matriks diagonal nxn, dan
(c) matriks segitiga

Jelaskan dan berikan masing-masing 1 contoh.

## Hint

In each case the characteristic polynomial factors immediately. For a triangular matrix, note that $\lambda I - T$ is triangular as well.

## Solution

(a) Identity matrix $I_n$: for every nonzero vector $x$, $I_n x = x = 1 \cdot x$, so every nonzero vector is an eigenvector and the only eigenvalue is $\lambda = 1$. Example: $I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ has eigenvalue $1$ with eigenspace $\mathbb{R}^2$.

(b) Diagonal matrix $D = \operatorname{diag}(d_1, d_2, \dots, d_n)$: $D e_i = d_i e_i$ for the standard basis vectors, and

$$\det(\lambda I - D) = (\lambda - d_1)(\lambda - d_2) \cdots (\lambda - d_n),$$

so the eigenvalues are exactly the diagonal entries $d_1, \dots, d_n$. Example: $\begin{bmatrix} 2 & 0 \\ 0 & -1 \end{bmatrix}$ has eigenvalues $2$ and $-1$.

(c) Triangular matrix $T$ (upper or lower): $\lambda I - T$ is triangular with diagonal entries $\lambda - t_{ii}$, so

$$\det(\lambda I - T) = (\lambda - t_{11})(\lambda - t_{22}) \cdots (\lambda - t_{nn}),$$

and the eigenvalues are the diagonal entries $t_{11}, \dots, t_{nn}$. Example: $\begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}$ has eigenvalues $2$ and $3$.
