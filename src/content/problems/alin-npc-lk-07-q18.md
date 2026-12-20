---
id: "alin-npc-lk-07-q18"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 7
question_label: "7"
points: 20
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 5)"
has_diagram: false
---

## Problem

7. Berikan masing-masing satu contoh matriks berordo 3x3 yang mempunyai tiga nilai eigen berbeda, dua nilai eigen berbeda dan satu nilai eigen. Mungkinkah ada matriks 3x3 yang mempunyai empat nilai eigen berbeda? Jelaskan.

## Hint

Upper triangular matrices display their eigenvalues on the diagonal, which makes examples easy to build. For the last question count the degree of the characteristic polynomial.

## Solution

For an upper triangular matrix the eigenvalues are exactly the diagonal entries.

- Three different eigenvalues:
$$A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 2 \\ 0 & 0 & 3 \end{bmatrix}, \qquad \lambda = 1,\ 2,\ 3.$$
- Two different eigenvalues:
$$B = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 2 \\ 0 & 0 & 2 \end{bmatrix}, \qquad \lambda = 1,\ 2.$$
- One eigenvalue:
$$C = \begin{bmatrix} 2 & 1 & 1 \\ 0 & 2 & 2 \\ 0 & 0 & 2 \end{bmatrix}, \qquad \lambda = 2.$$

A $3 \times 3$ matrix cannot have four different eigenvalues: its characteristic polynomial $\det(\lambda I - A)$ has degree $3$, so it has at most three distinct roots, and the eigenvalues are precisely those roots.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, p. 5), bobot: masing-masing bagian 5, total 20.

- Tiga nilai eigen berbeda: $A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 2 \\ 0 & 0 & 3 \end{bmatrix}$ dengan $\lambda = 1$, $\lambda = 2$, dan $\lambda = 3$.
- Dua nilai eigen berbeda: $B = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 2 \\ 0 & 0 & 2 \end{bmatrix}$ dengan $\lambda = 1$ dan $\lambda = 2$.
- Satu nilai eigen: $C = \begin{bmatrix} 2 & 1 & 1 \\ 0 & 2 & 2 \\ 0 & 0 & 2 \end{bmatrix}$ dengan $\lambda = 2$.
- Tidak mungkin suatu matriks $A$ berordo 3x3 memiliki empat nilai eigen berbeda karena persamaan karakteristik dari $A$ adalah polinom berderajat 3 sehingga paling banyak hanya akan memiliki tiga buah akar yang berbeda, dimana akar-akar ini merupakan nilai eigen dari $A$.