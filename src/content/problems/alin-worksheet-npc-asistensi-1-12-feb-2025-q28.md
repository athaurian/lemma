---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q28"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 28
question_label: "Slide 34"
points: null
language: "mixed"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 34)"
rubric_files: []
has_diagram: false
---

## Problem

True/False: matriks di bawah ini sudah berbentuk EBT

$$\begin{bmatrix} 1 & 0 & 3 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

Select one: True / False

## Hint

Check the four EBT conditions. Pay attention to the leading 1 in the last row and to the entries in its column.

## Solution

True. Check the EBT conditions:

1. There is no zero row, so the zero-row condition holds.
2. The leading 1s are at positions $(1,1)$, $(2,2)$ and $(3,4)$, moving strictly to the right row by row.
3. Each leading entry is $1$.
4. Above and below each leading 1 the entries are zero: column 1 is $[1, 0, 0]^T$, column 2 is $[0, 1, 0]^T$ and column 4 is $[0, 0, 1]^T$.

The entry $3$ sits in column 3, which has no leading 1, so it does not violate condition 4. Hence the matrix is in reduced row echelon form.
