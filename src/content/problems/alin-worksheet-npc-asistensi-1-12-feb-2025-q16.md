---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q16"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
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
    text: "$A = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$"
  - key: "B"
    text: "$B = \\begin{bmatrix} 1 & 2 & 4 \\\\ 0 & 0 & 0 \\\\ 0 & 1 & 3 \\end{bmatrix}$"
  - key: "C"
    text: "$C = \\begin{bmatrix} 1 & 0 & 3 \\\\ 1 & 0 & 1 \\\\ 0 & 1 & 0 \\end{bmatrix}$"
  - key: "D"
    text: "$D = \\begin{bmatrix} 1 & 0 & 0 & 3 \\\\ 0 & 1 & 0 & 2 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}$"
  - key: "E"
    text: "$E = \\begin{bmatrix} 1 & 0 & 0 & 1 \\\\ 0 & 1 & 2 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}$"
correct_choice:
  - "A"
  - "D"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 21)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The source does not say 'pilih semua', but its answer slide accepts two matrices, A and D, so correct_choice is a list."
---

## Problem

Diberikan matriks A, B, C, D, dan E sebagai berikut. Matriks manakah yang sudah dalam bentuk eselon baris tereduksi?

$$A = \begin{bmatrix} 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix} \qquad B = \begin{bmatrix} 1 & 2 & 4 \\ 0 & 0 & 0 \\ 0 & 1 & 3 \end{bmatrix}$$

$$C = \begin{bmatrix} 1 & 0 & 3 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix} \qquad D = \begin{bmatrix} 1 & 0 & 0 & 3 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 0 \end{bmatrix}$$

$$E = \begin{bmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix}$$

## Hint

Check each matrix against all four EBT conditions, paying attention to the position of zero rows and to the entries above each leading 1.

## Solution

The answer is **A and D**.

- **A** satisfies all EBT conditions. Its only nonzero row has leading 1 in the last column, and the zero rows are below it.
- **B** is not even in EB: the zero row is above the nonzero row $[0\ 1\ 3]$, so a zero row is not at the bottom.
- **C** fails because the leading 1 of the second row is in the same column as the leading 1 of the first row, not to the right of it.
- **D** satisfies all EBT conditions: leading 1s on the diagonal, zeros above and below them, and the remaining entries sit in columns without leading 1s.
- **E** is in EB but not EBT: the entry $2$ in the second row lies above the leading 1 of the third row (same column), so a column of a leading 1 is not zero above it.
