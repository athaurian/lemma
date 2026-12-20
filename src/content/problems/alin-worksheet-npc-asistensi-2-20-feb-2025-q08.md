---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q08"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 8
question_label: "Slide 18"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$AB = BA$'
  - key: "b"
    text: '$(AB)^T = A^T B^T$'
  - key: "c"
    text: '$(A + B)^2 = A^2 + 2AB + B^2$'
  - key: "d"
    text: '$(A^{-1}B)(B^{-1}A) = I$'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 18)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks $A$ dan $B$ yang berukuran $n \times n$. Berikut ini yang selalu BENAR adalah

## Hint

Try each identity on small noncommuting examples. Only one option can be proved from associativity alone.

## Solution

Option d is always true (whenever $A$ and $B$ are invertible):
$$(A^{-1}B)(B^{-1}A) = A^{-1}(BB^{-1})A = A^{-1}IA = A^{-1}A = I.$$

The other options fail in general.

- a fails: for $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, $AB = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ while $BA = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$.
- b fails: the correct rule is $(AB)^T = B^T A^T$. For $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, $(AB)^T = \begin{bmatrix} 2 & 4 \\ 1 & 3 \end{bmatrix}$ but $A^T B^T = \begin{bmatrix} 3 & 1 \\ 4 & 2 \end{bmatrix}$.
- c fails: $(A+B)^2 = A^2 + AB + BA + B^2$, and $AB + BA \neq 2AB$ in general. For $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, $AB = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ but $BA = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.