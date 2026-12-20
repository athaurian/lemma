---
id: "alin-worksheet-npc-asistensi-1-alin-q09"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 9
question_label: "Slide 13"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 13)"
rubric_files: []
has_diagram: false
---

## Problem

Matriks nol (matriks yang entrinya nol semua) adalah matriks yang tidak dalam bentuk eselon baris tereduksi karena tidak mempunyai satu-utama.

## Hint

Check the four EBT conditions against the zero matrix one by one. A condition that talks about leading 1s is silent when there are none.

## Solution

Salah (False). The zero matrix does satisfy all four EBT conditions, so it is in EBT, and also in EB:

1. Every row is a zero row, so all zero rows are at the bottom (there is nothing else).
2. There are no leading 1s, so the ordering condition is vacuously true.
3. There are no nonzero rows, so the "leading entry is 1" condition is vacuously true.
4. No column contains a leading 1, so the "zeros above and below a leading 1" condition is vacuously true.

For example the $2 \times 2$ zero matrix $\begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ is in EBT. Having no leading 1 is not a violation of the definition.
