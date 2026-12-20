---
id: "alin-npc-lk-02-q28"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 11
question_label: "C5"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 6)"
rubric_files: 
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2024／2025 Genap/Solusi LK2.pdf (p. 2)"
has_diagram: false
---

## Problem

Jika A dan B berordo sama dan memenuhi $A^{n} = B^{n}$ untuk suatu bilangan positif n, maka dapat dipastikan $A = B$

## Hint

Look for two different matrices with the same square. Nilpotent matrices are a natural place to search.

## Solution

Salah (False). Take
$$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & -1 \\ 0 & 0 \end{bmatrix}, \qquad n = 2.$$
Then $A^2 = B^2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, but $A \neq B$.

## Rubric Notes

Official rubric (Solusi LK2, 2024/2025, p. 2), verbatim:

Salah,

Counter example:

$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ dan $B = \begin{bmatrix} 0 & -1 \\ 0 & 0 \end{bmatrix}$ dan n = 2, maka diperoleh

$A^2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ dan $B^2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$. $A^2 = B^2$ tetapi $A \neq B$

Rubrik: 2 poin jika jawaban dan penjelasan benar, 1 poin jika jawaban benar tetapi penjelasan salah, 0 poin jika jawaban dan penjelasan salah atau tidak menjawab soal.
