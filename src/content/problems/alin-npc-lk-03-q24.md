---
id: "alin-npc-lk-03-q24"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 24
question_label: "C4"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 7)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2024／2025 Genap/Solusi LK3.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The 2024/2025 rubric answers the analogous statement with identical rows. The reasoning applies unchanged to proportional rows."
---

## Problem

$A$ merupakan matriks persegi yang baris pertamanya merupakan kelipatan dari baris ketiga, maka $A$ tidak memiliki determinan.

## Hint

Every square matrix has a determinant. What value does proportional rows force?

## Solution

**SALAH.** Every square matrix has a determinant, so the phrase "tidak memiliki determinan" is wrong. What is true is that the determinant equals zero. If the first row is $k$ times the third row, then the row operation $R_1 \leftarrow R_1 - kR_3$ produces a zero row without changing the determinant, and a matrix with a zero row has determinant zero. Equivalently, the rows are linearly dependent, and a matrix with dependent rows is singular.

## Rubric Notes

From the official answer key (Solusi LK3.pdf, Genap 2024/2025, item 1, 6 poin), verbatim. The rubric states the case of an identical first row, this problem states a proportional first row, and the answer and reasoning are the same:

> Jika dua baris dalam sebuah matriks persegi identik, maka matriks tersebut bernilai singular, yang artinya determinannya sama dengan nol. Namun, pernyataan "tidak mempunyai determinan" kurang tepat secara istilah. Semua matriks persegi selalu memiliki determinan yang terdefinisi, hanya saja nilainya bisa nol. Jadi, meskipun determinannya nol, matriks tersebut tetap memiliki determinan.
