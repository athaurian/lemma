---
id: "alin-worksheet-npc-asistensi-1-alin-q19"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 19
question_label: "Slide 25"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 25)"
rubric_files: []
has_diagram: false
---

## Problem

Eselon baris ter-reduksi selalu berupa matriks identitas

## Hint

Does EBT forbid zero rows? Does it forbid columns without a leading 1?

## Solution

Salah (False). A matrix in EBT may have zero rows and columns without leading 1s, so it need not be the identity.

For example

$$\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{bmatrix}$$

satisfies all EBT conditions: the zero row is at the bottom, the leading 1s are in columns 1 and 2 and move to the right, and those columns are zero elsewhere. It is not the identity matrix.

A matrix in EBT is the identity exactly when it is square, has no zero row, and every column contains a leading 1.
