---
id: "alin-ik22-lk-06-q18"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 18
language: "id"
question_label: "C"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

Refleksi: Jelaskan bagaimana kaitan antara konsep-konsep berikut ini: nilai eigen, aljabar matriks, sistem persamaan linear homogen, operasi baris elementer, dan determinan.

## Hint

Start from $Ax = \lambda x$ and move everything to one side. The result is a homogeneous system whose matrix is built from $A$ and $\lambda I$.

## Solution

The five concepts are linked by one chain.

1. **Nilai eigen and aljabar matriks.** An eigenvalue $\lambda$ of $A$ is a scalar for which $Ax = \lambda x$ has a nonzero solution $x$. Using matrix algebra, $Ax = \lambda x$ is rewritten as $Ax - \lambda x = 0$, that is $(A - \lambda I)x = 0$. The matrix $A - \lambda I$ is formed from $A$, the scalar $\lambda$ and the identity matrix.

2. **Sistem persamaan linear homogen.** The equation $(A - \lambda I)x = 0$ is a homogeneous linear system. It always has the trivial solution $x = 0$, and $x$ is an eigenvector exactly when a nontrivial solution exists. The set of all solutions is the eigenspace $E_\lambda = \operatorname{null}(A - \lambda I)$.

3. **Determinan.** A homogeneous square system has a nontrivial solution exactly when its coefficient matrix is singular, that is when $\det(A - \lambda I) = 0$. This is the characteristic equation, and its roots are the eigenvalues. The determinant therefore decides *which* $\lambda$ can be eigenvalues, and its degree gives the number of eigenvalues counted with multiplicity.

4. **Operasi baris elementer.** Once a candidate $\lambda$ is fixed, the eigenspace is found by solving $(A - \lambda I)x = 0$ with elementary row operations, reducing the matrix to row echelon form and reading off the free variables. The same operations give the rank and nullity that determine the geometric multiplicity, and they are the tool behind diagonalization.

5. **Back to matrix algebra.** With eigenvectors as columns, $AP = PD$, and when $P$ is invertible $A = PDP^{-1}$. Similarity and diagonalization are again statements in matrix algebra, and they explain why similar matrices share determinant and eigenvalues.

In short: matrix algebra turns the eigenvector condition into a homogeneous linear system, the determinant decides when that system has nontrivial solutions (giving the eigenvalues), and elementary row operations solve the system to produce the eigenvectors.
