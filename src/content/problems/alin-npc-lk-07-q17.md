---
id: "alin-npc-lk-07-q17"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 6
question_label: "6"
points: 15
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 4)"
has_diagram: false
---

## Problem

6. Misalkan $A$ adalah matriks berukuran nxn, $\lambda$ adalah suatu nilai eigen dari $A$, dan $\mathbf{x}$ adalah vektor eigen yang berpadanan.

a) Buktikan bahwa, untuk $k$ bilangan bulat positif, $\lambda^{k}$ adalah suatu nilai eigen untuk $A^{k}$ dan $\mathbf{x}$ adalah vektor eigen dari $A^{k}$ yang berpadanan.

b) Berikan contoh dari pernyataan poin a dengan menggunakan suatu matriks $A$ berukuran 2x2 dan $k = 2$.

## Hint

Induct on $k$, using $A^{k+1}\mathbf{x} = A(A^{k}\mathbf{x})$. For the example reuse a matrix whose eigenvalues you already know.

## Solution

a. We prove by induction on $k \ge 1$ that $A^{k}\mathbf{x} = \lambda^{k}\mathbf{x}$. Since $\mathbf{x} \neq \mathbf{0}$, this says that $\lambda^{k}$ is an eigenvalue of $A^{k}$ with eigenvector $\mathbf{x}$.

Base case $k = 1$: $A\mathbf{x} = \lambda\mathbf{x}$ holds by hypothesis.

Inductive step: assume $A^{k}\mathbf{x} = \lambda^{k}\mathbf{x}$. Then
$$A^{k+1}\mathbf{x} = A(A^{k}\mathbf{x}) = A(\lambda^{k}\mathbf{x}) = \lambda^{k}(A\mathbf{x}) = \lambda^{k}(\lambda\mathbf{x}) = \lambda^{k+1}\mathbf{x}.$$
Hence the statement holds for every positive integer $k$.

b. Take $A = \begin{bmatrix} 6 & -2 \\ -2 & 3 \end{bmatrix}$, which has eigenvalue $\lambda = 2$ with eigenvector $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$. For $k = 2$,
$$A^{2} = \begin{bmatrix} 6 & -2 \\ -2 & 3 \end{bmatrix}\begin{bmatrix} 6 & -2 \\ -2 & 3 \end{bmatrix} = \begin{bmatrix} 40 & -18 \\ -18 & 13 \end{bmatrix},$$
and
$$A^{2}\mathbf{x} = \begin{bmatrix} 40 & -18 \\ -18 & 13 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 4 \\ 8 \end{bmatrix} = 4\begin{bmatrix} 1 \\ 2 \end{bmatrix} = 2^{2}\mathbf{x} = \lambda^{2}\mathbf{x}.$$
So $\lambda^{2} = 4$ is an eigenvalue of $A^{2}$ with eigenvector $\mathbf{x}$.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, p. 4), bobot: masing-masing bagian 7.5, total 15.

a) Pertama dibuktikan untuk $k = 2$: $A^{2}\mathbf{x} = A(A\mathbf{x}) = A\lambda\mathbf{x} = \lambda(A\mathbf{x}) = \lambda(\lambda\mathbf{x}) = \lambda^{2}\mathbf{x}$. Selanjutnya misalkan pernyataan benar untuk $k = n-1$, yaitu $A^{n-1}\mathbf{x} = \lambda^{n-1}\mathbf{x}$. Maka $A^{n}\mathbf{x} = A(A^{n-1}\mathbf{x}) = A\lambda^{n-1}\mathbf{x} = \lambda^{n-1}(A\mathbf{x}) = \lambda^{n-1}(\lambda\mathbf{x}) = \lambda^{n}\mathbf{x}$. Terbukti.

b) Dari soal nomor 3, $\lambda = 2$ adalah nilai eigen dari $A = \begin{bmatrix} 6 & -2 \\ -2 & 3 \end{bmatrix}$ dengan $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$ vektor eigen yang berpadanan, maka $A^{2} = \begin{bmatrix} 40 & -18 \\ -18 & 13 \end{bmatrix}$ sehingga diperoleh $A^{2}\mathbf{x} = \begin{bmatrix} 4 \\ 8 \end{bmatrix} = 2^{2}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \lambda^{2}\mathbf{x}$.