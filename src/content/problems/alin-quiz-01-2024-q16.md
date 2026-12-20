---
id: "alin-quiz-01-2024-q16"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 16
question_label: "16"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "Semuanya tidak memiliki inverse"
  - key: "b"
    text: "$B$"
  - key: "c"
    text: "$C$"
  - key: "d"
    text: "$A$"
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 12)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 12)"
has_diagram: false
has_illegible: false
---

## Problem

Diberikan matriks berikut ini.

$A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$

$B = \begin{pmatrix} 0 & 0 & 0 \\ 12 & 1 & 0 \\ 0 & -1 & 1 \end{pmatrix}$

$C = \begin{pmatrix} 1 & 9 & 0 \\ 1 & 3 & 0 \\ 0 & 0 & 1 \end{pmatrix}$

Manakah yang memiliki inverse?

## Hint

A square matrix is invertible exactly when its determinant is nonzero.

## Solution

Compute determinants:

- $\det A = 1 \cdot 1 - 1 \cdot 1 = 0$, so $A$ is singular (its two rows are equal).
- $B$ has a zero row, so $\det B = 0$ and $B$ is singular.
- Expanding $C$ along the third column (or the third row), $\det C = 1 \cdot (1 \cdot 3 - 9 \cdot 1) = -6 \neq 0$, so $C$ is invertible.

Only $C$ has an inverse. The correct choice is c.

## Rubric Notes

Moodle review: Question 16, Correct (1.00/1.00). Accepted answer: $C$.
