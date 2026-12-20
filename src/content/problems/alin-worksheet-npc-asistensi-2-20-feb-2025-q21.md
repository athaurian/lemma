---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q21"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 21
question_label: "Slide 43"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$'
  - key: "b"
    text: '$B = \begin{bmatrix} 0 & 2 \\ 3 & 0 \end{bmatrix}$'
  - key: "c"
    text: '$C = \begin{bmatrix} 0 & 8 \\ 0 & 3 \end{bmatrix}$'
  - key: "d"
    text: '$D = \begin{bmatrix} 7 & 2 \\ 0 & 5 \end{bmatrix}$'
correct_choice: "c"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-2-20-feb-2025-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 43)"
rubric_files: []
has_diagram: false
---

## Problem

Matriks yang tidak mungkin memiliki invers adalah

## Hint

For a $2 \times 2$ matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$, the inverse exists exactly when $ad - bc \neq 0$.

## Solution

For a $2 \times 2$ matrix the determinant is $ad - bc$, and the matrix is invertible exactly when it is nonzero.

- a: $\det\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = 1 \neq 0$, invertible.
- b: $\det\begin{bmatrix} 0 & 2 \\ 3 & 0 \end{bmatrix} = 0 - 6 = -6 \neq 0$, invertible.
- c: $\det\begin{bmatrix} 0 & 8 \\ 0 & 3 \end{bmatrix} = 0 - 0 = 0$, not invertible.
- d: $\det\begin{bmatrix} 7 & 2 \\ 0 & 5 \end{bmatrix} = 35 - 0 = 35 \neq 0$, invertible.

The matrix in option c has a zero column, so its determinant is zero and it cannot have an inverse. The answer is c.