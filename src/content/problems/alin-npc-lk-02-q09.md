---
id: "alin-npc-lk-02-q09"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 9
question_label: "C1"
points: 3
language: "id"
topics:
  - "matrix-algebra"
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
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK02_Kunci.pdf (p. 8)"
has_diagram: false
audit_notes:
  - "The rubric file is the LK2 key from 2022/2023, an older edition of the same worksheet, but it answers this statement word for word."
---

## Problem

Perkalian matriks bersifat asosiatif dan komutatif.

## Hint

Check each property separately: does $(AB)C = A(BC)$ always hold, and does $AB = BA$ always hold?

## Solution

Salah (False). Matrix multiplication is associative, $(AB)C = A(BC)$, whenever the products are defined, but it is not commutative. For example
$$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}$$
give $AB = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ and $BA = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$, which differ.

## Rubric Notes

Official rubric (LK02 Kunci, 2022/2023, p. 8), verbatim:

Salah

Alasan/penjelasan:

Pernyataan yang BENAR: Perkalian matriks persegi bersifat asosiatif tetapi tidak komutatif.

Counter example:

Diberikan $A = \begin{pmatrix} 0 & 1 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$, $AB = \begin{pmatrix} 0 & 1 \\ 0 & 1 \end{pmatrix}$, $BA = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$, dan $AB \neq BA$

[bisa ditambahkan bukti bahwa perkalian matriks bersifat assosiatif]
