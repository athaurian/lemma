---
id: "alin-worksheet-npc-asistensi-9-aljabar-linear-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 9 Aljabar Linear (27 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-9-aljabar-linear"
question_number: 1
question_label: "Latihan Soal 1"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-9-aljabar-linear-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 9 Aljabar Linear.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks

$$A = \begin{bmatrix} -1 & 3 & -1 \\ 0 & 2 & 0 \\ 0 & 1 & -2 \end{bmatrix}$$

a) Tentukan nilai-nilai Eigen dari $A$.

b) Tentukan Ruang Eigen yang bersesuaian dengan setiap nilai Eigen.

c) Tentukan multiplisitas geometri dan multiplisitas aljabar dari masing-masing nilai Eigen $A$ tersebut.

d) Apakah matriks $A$ di atas dapat didiagonalkan? Jika bisa, tentukan matriks $P$ dan $D$ nya. Jika tidak bisa, jelaskan alasannya.

## Hint

Find the eigenvalues from the characteristic equation $\det(A - \lambda I) = 0$, then compute each eigenspace as the null space of $A - \lambda I$. The matrix is diagonalizable exactly when the geometric multiplicity equals the algebraic multiplicity for every eigenvalue.

## Solution

### a) Eigenvalues

Expand the determinant along the first column, which has two zero entries:

$$\det(A-\lambda I)=\begin{vmatrix}-1-\lambda & 3 & -1\\ 0 & 2-\lambda & 0\\ 0 & 1 & -2-\lambda\end{vmatrix}=(-1-\lambda)\left((2-\lambda)(-2-\lambda)-0\right).$$

Since $(2-\lambda)(-2-\lambda)=\lambda^2-4$,

$$\det(A-\lambda I)=(-1-\lambda)(\lambda^2-4)=-(\lambda+1)(\lambda-2)(\lambda+2).$$

So the characteristic equation gives the three eigenvalues $\lambda_1=2$, $\lambda_2=-2$, and $\lambda_3=-1$.

### b) Eigenspaces

For each eigenvalue solve $(A-\lambda I)x=0$.

For $\lambda=2$,

$$A-2I=\begin{bmatrix}-3 & 3 & -1\\ 0 & 0 & 0\\ 0 & 1 & -4\end{bmatrix}.$$

The second row gives $y=4z$, and the first row then gives $-3x+12z-z=0$, which means $x=11z/3$. With $z=t$,

$$E_2=\left\{t\begin{bmatrix}11/3\\ 4\\ 1\end{bmatrix} : t\in\mathbb{R}\right\}=\operatorname{span}\left\{\begin{bmatrix}11\\ 12\\ 3\end{bmatrix}\right\}.$$

For $\lambda=-2$,

$$A+2I=\begin{bmatrix}1 & 3 & -1\\ 0 & 4 & 0\\ 0 & 1 & 0\end{bmatrix}.$$

The second row gives $y=0$, and the first row then gives $x=z$. Therefore

$$E_{-2}=\operatorname{span}\left\{\begin{bmatrix}1\\ 0\\ 1\end{bmatrix}\right\}.$$

For $\lambda=-1$,

$$A+I=\begin{bmatrix}0 & 3 & -1\\ 0 & 3 & 0\\ 0 & 1 & -1\end{bmatrix}.$$

The second row gives $y=0$, the first row then gives $z=0$, and $x$ is free:

$$E_{-1}=\operatorname{span}\left\{\begin{bmatrix}1\\ 0\\ 0\end{bmatrix}\right\}.$$

### c) Multiplicities

The characteristic polynomial has degree $3$ with three distinct roots. Hence every eigenvalue is simple and the algebraic multiplicity is $m_a(\lambda)=1$ for each of them. Each eigenspace above is one-dimensional, so the geometric multiplicity is $m_g(\lambda)=1$ for each of them.

### d) Diagonalization

For every eigenvalue $m_g(\lambda)=m_a(\lambda)$, so $A$ is diagonalizable. Choosing the eigenvectors as columns gives

$$P=\begin{bmatrix}11 & 1 & 1\\ 12 & 0 & 0\\ 3 & 1 & 0\end{bmatrix}, \qquad D=\begin{bmatrix}2 & 0 & 0\\ 0 & -2 & 0\\ 0 & 0 & -1\end{bmatrix},$$

and $AP=PD$, with $\det(P)=12\neq 0$. Therefore $P^{-1}AP=D$.