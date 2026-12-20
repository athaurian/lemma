---
id: "alin-worksheet-npc-asistensi-1-alin-q08"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 8
question_label: "Slide 12"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 12)"
rubric_files: []
has_diagram: false
---

## Problem

Setiap matriks dalam bentuk eselon baris pasti berada dalam bentuk eselon baris tereduksi (EBT).

## Hint

Compare the two definitions. EBT requires everything EB requires plus one more condition. In which direction does the implication go?

## Solution

Salah (False). The implication goes the other way: every matrix in EBT is in EB, but not every matrix in EB is in EBT.

EBT is EB plus the condition that every entry above a leading 1 is zero. A matrix in EB may have nonzero entries above a leading 1, for example

$$\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$$

is in EB but not in EBT, because the entry $2$ above the leading 1 of the second row is nonzero.
