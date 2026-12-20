---
id: "alin-worksheet-npc-asistensi-1-alin-q16"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 16
question_label: "Slide 21"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "A"
    text: '$\begin{bmatrix} 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$'
  - key: "B"
    text: '$\begin{bmatrix} 1 & 2 & 4 \\ 0 & 0 & 0 \\ 0 & 1 & 3 \end{bmatrix}$'
  - key: "C"
    text: '$\begin{bmatrix} 1 & 0 & 3 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$'
  - key: "D"
    text: '$\begin{bmatrix} 1 & 0 & 0 & 3 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 0 \end{bmatrix}$'
  - key: "E"
    text: '$\begin{bmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix}$'
correct_choice:
  - "A"
  - "D"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-1-alin-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 21)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The five matrices are embedded images on the slide. They were read from the pictures and transcribed with the labels printed in each picture."
  - "The source does not say 'pilih semua', but its answer slide accepts A and D, so correct_choice is a list."
---

## Problem

Diberikan matriks A, B, C, D, dan E sebagai berikut. Matriks manakah yang sudah dalam bentuk eselon baris tereduksi?

$$A = \begin{bmatrix} 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

$$B = \begin{bmatrix} 1 & 2 & 4 \\ 0 & 0 & 0 \\ 0 & 1 & 3 \end{bmatrix}$$

$$C = \begin{bmatrix} 1 & 0 & 3 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$$

$$D = \begin{bmatrix} 1 & 0 & 0 & 3 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 0 \end{bmatrix}$$

$$E = \begin{bmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix}$$

## Hint

Check each matrix against the four EBT conditions, paying attention to the position of zero rows and to the entries in any column that contains a leading 1.

## Solution

The answer is **A and D**.

- **A** satisfies all EBT conditions. Its only nonzero row has leading 1 in the last column, and the zero rows are below it.
- **B** is not even in EB: the zero row sits above the nonzero row $[0\ 1\ 3]$, so zero rows are not at the bottom.
- **C** fails because the second row starts with 1 in the same column as the leading 1 of the first row, so leading 1s do not move to the right.
- **D** satisfies all EBT conditions. The leading 1s are in columns 1, 2, 3, each such column has zeros elsewhere, and the extra entries 3 and 2 are in column 4, which has no leading 1.
- **E** is in EB but not in EBT: the entry 2 in the second row is in the column of the third row's leading 1, so that column is not zero above the leading 1.
