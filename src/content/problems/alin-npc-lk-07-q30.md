---
id: "alin-npc-lk-07-q30"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 19
question_label: "B6"
points: 5
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 15)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 15)"
has_diagram: false
---

## Problem

6. Jika matriks dapat didiagonalkan, maka matriks yang mendiagonalkan tunggal.

Benar/Salah

Alasan/penjelasan:

## Hint

Eigenvectors are determined only up to a nonzero scalar multiple, and their order is arbitrary.

## Solution

**Salah.** The diagonalizing matrix is not unique. If $P$ diagonalizes $A$, then so does $2P$ (or $cP$ for any $c \neq 0$): the columns of $P$ are eigenvectors, and any nonzero scalar multiple of an eigenvector is again an eigenvector with the same eigenvalue. One can also reorder the columns of $P$ together with the corresponding diagonal entries of $D$.

Concretely, $A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$ is diagonalized by $P_{1} = I$ and also by $P_{2} = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$, with $P_{1}^{-1}AP_{1} = P_{2}^{-1}AP_{2} = A$, and $P_{1} \neq P_{2}$.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, p. 15), bobot 5: SALAH. Misalnya $P$ matriks yang mendiagonalkan $A$, maka kolom-kolom $P$ merupakan vektor eigen dari $A$. Misalkan $\mathbf{v}_{1}$ adalah kolom pertama $P$, maka $2\mathbf{v}_{1}$ juga merupakan vektor eigen dari $A$ yang bersesuaian dengan nilai eigen yang sama. $P'$, yaitu $P$ dengan mengganti $\mathbf{v}_{1}$ dengan $2\mathbf{v}_{1}$, juga mendiagonalkan $A$. $P$ dan $P'$ berbeda, jadi matriks yang mendiagonalkan $A$ tidak tunggal.