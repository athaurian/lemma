---
id: "alin-ik22-lk-06-q12"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 12
language: "id"
question_label: "12"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Matriks $A$ dan $B$ dikatakan similar jika dan hanya jika terdapat matriks $P$ sedemikian hingga $A = PBP^{-1}$. Jika $A$ dan $B$ similar, tunjukkan bahwa

[1] $\det(A) = \det(B)$
[2] $A$ dan $B$ bersama-sama mempunyai inverse atau tidak mempunyai inverse.
[3] Persamaan karakteristik $A$ dan $B$ sama.
[4] Nilai-nilai eigen $A$ sama dengan nilai-nilai eigen $B$.
[5] Vektor-vektor eigen $A$ dan $B$ bisa jadi berbeda.

## Hint

Use $A = PBP^{-1}$ and the multiplicativity of the determinant. For [5] find an explicit example where the eigenvectors change.

## Solution

Assume $A = PBP^{-1}$ with $P$ invertible.

[1] $\det(A) = \det(PBP^{-1}) = \det(P)\det(B)\det(P^{-1}) = \det(P)\det(B)\dfrac{1}{\det(P)} = \det(B)$.

[2] A square matrix is invertible exactly when its determinant is nonzero. By [1], $\det(A)$ and $\det(B)$ are equal, so either both are nonzero (both invertible) or both are zero (neither invertible).

[3] For every scalar $\lambda$,

$$\det(\lambda I - A) = \det(\lambda I - PBP^{-1}) = \det(P(\lambda I - B)P^{-1}) = \det(P)\det(\lambda I - B)\det(P^{-1}) = \det(\lambda I - B),$$

so $A$ and $B$ have the same characteristic polynomial, hence the same characteristic equation.

[4] The eigenvalues are the roots of the characteristic polynomial. By [3] the two polynomials are identical, so $A$ and $B$ have the same eigenvalues with the same multiplicities.

[5] Eigenvectors are generally not preserved. If $x$ is an eigenvector of $B$ with eigenvalue $\lambda$, then $Px$ is an eigenvector of $A$ with the same eigenvalue, because

$$A(Px) = PBP^{-1}Px = PBx = P(\lambda x) = \lambda (Px).$$

Since $Px \neq x$ in general, the eigenvectors of $A$ and $B$ can differ. Example:

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}, \qquad P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$

Then $A = PBP^{-1}$, the eigenvector of $A$ for $\lambda = 1$ is $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$, while the eigenvector of $B$ for $\lambda = 1$ is $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$.
