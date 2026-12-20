---
id: "alin-ik22-lk-06-q03"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 3
language: "id"
question_label: "3"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-06-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks $A = \begin{bmatrix} 1 & 2 \\ -1 & 4 \end{bmatrix}$

a. Tentukan semua nilai eigen dari $A$.
b. Ambil $\lambda$, salah satu nilai eigen dari $A$. Tentukan semua vektor eigen yang bersesuaian dengannya?
c. Ruang eigen dari $A$ yang bersesuaian dengan $\lambda$ (nilai eigen yang dipilih di bagian (b)) adalah ..........................................
d. Apakah ruang eigen memuat selain vektor eigen?

## Hint

Solve $\det(A - \lambda I) = 0$ for the eigenvalues, then find a basis of $\operatorname{null}(A - \lambda I)$ for each one.

## Solution

a. The characteristic polynomial is

$$p(\lambda) = \det(A - \lambda I) = (1-\lambda)(4-\lambda) - (2)(-1) = \lambda^2 - 5\lambda + 6 = (\lambda - 2)(\lambda - 3),$$

so the eigenvalues are $\lambda = 2$ and $\lambda = 3$.

b. Take $\lambda = 2$. Then

$$A - 2I = \begin{bmatrix} -1 & 2 \\ -1 & 2 \end{bmatrix},$$

and $-x_1 + 2x_2 = 0$ gives $x_1 = 2x_2$. The eigenvectors for $\lambda = 2$ are all nonzero multiples $t\begin{bmatrix} 2 \\ 1 \end{bmatrix}$ with $t \neq 0$.

For $\lambda = 3$,

$$A - 3I = \begin{bmatrix} -2 & 2 \\ -1 & 1 \end{bmatrix},$$

so $x_1 = x_2$ and the eigenvectors are $t\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ with $t \neq 0$.

c. For $\lambda = 2$,

$$E_2 = \operatorname{null}(A - 2I) = \left\{ t\begin{bmatrix} 2 \\ 1 \end{bmatrix} : t \in \mathbb{R} \right\} = \operatorname{span}\left\{ \begin{bmatrix} 2 \\ 1 \end{bmatrix} \right\}.$$

For $\lambda = 3$, $E_3 = \operatorname{span}\left\{ \begin{bmatrix} 1 \\ 1 \end{bmatrix} \right\}$.

d. Yes. The eigenspace $E_\lambda = \operatorname{null}(A - \lambda I)$ is a subspace, so it contains the zero vector $0$, and $0$ is not an eigenvector because an eigenvector must be nonzero. Every other vector of the eigenspace is an eigenvector with eigenvalue $\lambda$.
