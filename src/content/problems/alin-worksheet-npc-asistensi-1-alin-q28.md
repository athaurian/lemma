---
id: "alin-worksheet-npc-asistensi-1-alin-q28"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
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
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-1-alin-q28.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 34)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The matrix is an embedded image on the slide. It was read from the picture and transcribed."
---

## Problem

True/False: matriks di bawah ini sudah berbentuk EBT

$$\begin{bmatrix} 1 & 0 & 3 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

Select one:

True

False

## Hint

Check the four EBT conditions, especially the position of the leading 1 in the last row and the entries in its column.

## Solution

True. Check the EBT conditions:

1. There is no zero row, so the zero-row condition holds.
2. The leading 1s are in positions $(1,1)$, $(2,2)$ and $(3,4)$, moving strictly to the right from row to row.
3. Each leading entry is 1.
4. In each leading-1 column the other entries are zero: column 1 is $[1, 0, 0]^T$, column 2 is $[0, 1, 0]^T$ and column 4 is $[0, 0, 1]^T$.

The entry 3 sits in column 3, which contains no leading 1, so it does not violate condition 4. Hence the matrix is in reduced row echelon form.
