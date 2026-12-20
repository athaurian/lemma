---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q08"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 8
question_label: "Slide 12"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "true-false"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

Setiap matriks dalam bentuk eselon baris pasti berada dalam bentuk eselon baris tereduksi (EBT).

## Hint

Compare the definitions in the other direction. EBT has one additional requirement beyond EB.

## Solution

Salah (False). The implication holds the other way: every matrix in reduced row echelon form (EBT) is also in row echelon form (EB), because EBT is EB plus the condition that every entry above a leading 1 is zero.

The converse fails. For example

$$\begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 0 & 0 & 0 \end{bmatrix}$$

is in EB, but the entry $2$ above the leading 1 in the second row is not zero, so it is not in EBT.

Each matrix can be put into EBT by Gauss-Jordan elimination, but being EB does not force a matrix to already be EBT.
