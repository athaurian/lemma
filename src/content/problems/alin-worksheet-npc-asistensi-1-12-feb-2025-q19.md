---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q19"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 19
question_label: "Slide 25"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "true-false"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

Eselon baris ter-reduksi selalu berupa matriks identitas

## Hint

Write down the EBT conditions and look for a small matrix that satisfies all of them but is not the identity.

## Solution

Salah (False). A matrix in reduced row echelon form need not be the identity. For example

$$\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{bmatrix}$$

satisfies all four EBT conditions (zero row at the bottom, leading 1s moving right, leading entries equal to 1, zeros above and below each leading 1), yet it is not the identity matrix: it has a zero row and a nonzero entry in a non-pivot column.

The identity matrix is in EBT, but EBT is much broader. It includes every matrix already reduced, square or not, with any number of zero rows.
