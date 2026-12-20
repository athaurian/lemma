---
id: "alin-npc-lk-07-q28"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 17
question_label: "B4"
points: 5
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 14-15)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 14-15)"
has_diagram: false
---

## Problem

4. Jika A matriks yang mempunyai inverse yang dapat didiagonalkan, maka $(A^{T})^{-1}$ juga dapat didiagonalkan.

Benar/Salah

Alasan/penjelasan:

## Hint

If $A = PDP^{-1}$ then $A^{T} = (P^{-1})^{T}DP^{T}$, and the inverse of a diagonal matrix is diagonal.

## Solution

**Benar.** Since $A$ is diagonalizable there are an invertible $P$ and a diagonal $D$ with $A = PDP^{-1}$. Then
$$A^{T} = (PDP^{-1})^{T} = (P^{-1})^{T}D^{T}P^{T} = (P^{-1})^{T}DP^{T},$$
so $A^{T}$ is similar to the diagonal matrix $D$ (use $D^{T} = D$). Moreover $A$ invertible means $D$ is invertible (all its diagonal entries are nonzero), and
$$(A^{T})^{-1} = \big((P^{-1})^{T}DP^{T}\big)^{-1} = (P^{T})^{-1}D^{-1}P^{T}.$$
Hence $(A^{T})^{-1}$ is similar to the diagonal matrix $D^{-1}$ and is therefore diagonalizable.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, pp. 14-15), bobot 5: BENAR. Misalkan $A$ dapat didiagonalkan oleh $P$ menjadi matriks diagonal $D$, $A = PDP^{-1}$. Maka $A^{T} = (PDP^{-1})^{T} = (P^{-1})^{T}D^{T}P^{T}$ dengan $D^{T} = D$, sehingga $(A^{T})^{-1} = ((P^{-1})^{T}DP^{T})^{-1} = (P^{T})^{-1}D^{-1}((P^{-1})^{T})^{-1}$. Jadi $(A^{T})^{-1}$ dapat didiagonalkan oleh $(P^{T})^{-1}$ menjadi $D^{-1}$.