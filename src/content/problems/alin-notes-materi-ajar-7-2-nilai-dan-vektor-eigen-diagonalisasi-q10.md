---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 10
question_label: "Latihan 12: diagonalisasi"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 12: diagonalisasi

Diberikan matriks $A$

$$A = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 3 & 0 & 1 \end{pmatrix}$$

a. Selidiki apakah $A$ dapat didiagonalisasi.

b. Jika demikian, maka cari matriks $P$ yang mendiagonalkan $A$ serta tentukan $P^{-1}AP$.

## Hint

$A$ is lower triangular, so its eigenvalues are the diagonal entries. For each eigenvalue compute a basis of the eigenspace $(A - \lambda I)\mathbf{x} = \mathbf{0}$ and compare the dimensions with the algebraic multiplicities.

## Solution

a. Since $A$ is lower triangular, the eigenvalues are the diagonal entries $0, 0, 1$. The characteristic equation is

$$\det(\lambda I - A) = \det\begin{pmatrix} \lambda & 0 & 0 \\ 0 & \lambda & 0 \\ -3 & 0 & \lambda - 1 \end{pmatrix} = \lambda^2(\lambda - 1) = 0.$$

For $\lambda = 0$, solve $A\mathbf{x} = \mathbf{0}$. The only relation is $3x_1 + x_3 = 0$, so

$$x_3 = -3x_1, \qquad \mathbf{x} = \begin{pmatrix} x_1 \\ x_2 \\ -3x_1 \end{pmatrix} = x_1\begin{pmatrix} 1 \\ 0 \\ -3 \end{pmatrix} + x_2\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix},$$

and a basis of $E_{\lambda=0}$ is $\left\{\begin{pmatrix} 1 \\ 0 \\ -3 \end{pmatrix}, \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}\right\}$, with $\dim(E_0) = 2$ equal to the algebraic multiplicity $2$.

For $\lambda = 1$, solve $(A - I)\mathbf{x} = \mathbf{0}$:

$$A - I = \begin{pmatrix} -1 & 0 & 0 \\ 0 & -1 & 0 \\ 3 & 0 & 0 \end{pmatrix} \longrightarrow \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix},$$

so $x_1 = x_2 = 0$ and a basis of $E_{\lambda=1}$ is $\left\{\begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}\right\}$, with $\dim(E_1) = 1$ equal to the algebraic multiplicity $1$.

The geometric multiplicity equals the algebraic multiplicity for every eigenvalue, so $A$ dapat didiagonalisasi.

b. Taking the basis vectors as columns,

$$P = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -3 & 0 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 3 & 0 & 1 \end{pmatrix},$$

and

$$P^{-1}AP = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} = D.$$
