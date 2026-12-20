---
id: "alin-npc-lk-07-q29"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 18
question_label: "B5"
points: 5
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 15)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 15)"
has_diagram: false
---

## Problem

5. A matriks berordo 3x3. A dapat didiagonalkan, maka terdapat basis $\mathbb{R}^{3}$ yang terdiri atas vektor-vektor eigen dari A.

Benar/Salah

Alasan/penjelasan:

## Hint

Write $P^{-1}AP = D$ and read the columns of $P$ as eigenvectors.

## Solution

**Benar.** $A$ is diagonalizable, so there is an invertible $P$ with $P^{-1}AP = D$ diagonal. This means $AP = PD$, so each column of $P$ is an eigenvector of $A$: column $j$ satisfies $A\mathbf{p}_{j} = \lambda_{j}\mathbf{p}_{j}$. Since $P$ is invertible, its $3$ columns are linearly independent, so they form a basis of $\mathbb{R}^{3}$ consisting of eigenvectors of $A$.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, p. 15), bobot 5: BENAR. $A$ dapat didiagonalkan, misalnya oleh $P$ menjadi $D$. $P$ adalah matriks yang mempunyai invers, sehingga himpunan kolom-kolomnya bebas linear. $AP = PD$. Maka $P$ adalah matriks yang kolom-kolomnya bebas linear dan merupakan vektor-vektor eigen dari $\mathbb{R}^{n}$. Jadi terdapat basis $\mathbb{R}^{n}$ yang terdiri atas vektor-vektor eigen dari $A$ yaitu himpunan kolom-kolom $P$.