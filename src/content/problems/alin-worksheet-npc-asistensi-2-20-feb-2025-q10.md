---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q10"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 10
question_label: "Slide 22"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$(A + B)^2 = A^2 + B^2 + 2AB$'
  - key: "b"
    text: '$AB = BA$ maka $A$ dan $B$ persegi'
  - key: "c"
    text: '$AB$ terdefinisi maka $BA$ terdefinisi'
  - key: "d"
    text: '$AB = O$ maka $A = O$ atau $B = O$'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 22)"
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini sifat perkalian matriks adalah

## Hint

Check each statement against the definition of matrix multiplication. For the true one, compare the sizes forced by $AB$ and by $BA$.

## Solution

Option b is correct. Suppose $A$ is $m \times n$ and $B$ is $n \times p$. Then $AB$ is $m \times p$, and $BA$ is defined only when $p = m$, in which case $BA$ is $n \times n$. If $AB = BA$, the two sides have the same size, so $m \times p = n \times n$, giving $m = n = p$. Hence $A$ and $B$ are square matrices of the same order.

The others fail.

- a fails: $(A+B)^2 = A^2 + AB + BA + B^2$, and $AB + BA \neq 2AB$ in general. With $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, $AB = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ while $BA = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.
- c fails: for $A$ of size $3 \times 4$ and $B$ of size $4 \times 5$, $AB$ is defined ($3 \times 5$) but $BA$ is not.
- d fails: $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ are both nonzero, yet $AB = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.