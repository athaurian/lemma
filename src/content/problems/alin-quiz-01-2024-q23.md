---
id: "alin-quiz-01-2024-q23"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 23
question_label: "23"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$A$"
  - key: "b"
    text: "Semuanya bukan matriks orthogonal"
  - key: "c"
    text: "$A$ dan $B$"
  - key: "d"
    text: "$A$ dan $C$"
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 18)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 18)"
has_diagram: false
has_illegible: false
---

## Problem

Diberikan matriks berikut ini.

$A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$

$B = \begin{pmatrix} 12 & 0 \\ 0 & -1 \end{pmatrix}$

$C = \begin{pmatrix} 2 & 0 & 2 \\ 0 & 2 & 0 \\ 2 & 0 & 2 \end{pmatrix}$

Manakah yang merupakan matriks orthogonal?

## Hint

A matrix $M$ is orthogonal when $M^{T}M = I$. Its columns must have length $1$ and be mutually orthogonal.

## Solution

Check $M^{T}M = I$:

- $A = I$, and $I^{T}I = I$: $A$ is orthogonal.
- $B = \operatorname{diag}(12, -1)$: the first column has length $12 \neq 1$, so $B$ is not orthogonal.
- $C$ has equal first and third rows, so it is singular ($\det C = 0$), while every orthogonal matrix is invertible: $C$ is not orthogonal.

Only $A$ is orthogonal, so the correct choice is a.

## Rubric Notes

Moodle review: Question 23, Correct (1.00/1.00). Accepted answer: $A$.
