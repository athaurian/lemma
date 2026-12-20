---
id: "alin-quiz-04-2024-q17"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 17
question_label: "17"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\begin{bmatrix}-1&0\\0&1\end{bmatrix}$'
  - key: "b"
    text: '$\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$'
  - key: "c"
    text: '$\begin{bmatrix}0&-1\\0&0\end{bmatrix}$'
  - key: "d"
    text: '$\begin{bmatrix}0&-1\\-1&0\end{bmatrix}$'
correct_choice: "d"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 4 (06 Desember 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 4 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

$T$ pencerminan terhadap garis $y = -x$, maka matriks standarnya adalah...

## Hint

Reflection in the line $y = -x$ sends $(x,y)$ to $(-y,-x)$. Track where $e_1$ and $e_2$ go.

## Solution

Reflection in $y = -x$ maps $(x,y)$ to $(-y,-x)$. Hence $T(e_1) = T(1,0) = (0,-1)$ and $T(e_2) = T(0,1) = (-1,0)$, and these are the columns of the standard matrix, $[T] = \begin{bmatrix}0&-1\\-1&0\end{bmatrix}$. The correct choice is (d).

## Rubric Notes

The official answer key states: "The correct answer is: $\begin{bmatrix}0&-1\\-1&0\end{bmatrix}$." (1.00/1.00 marks).

The discussion notes in the same rubric add: "matriks standard: $[T] = \begin{bmatrix}0&-1\\-1&0\end{bmatrix}$, $\det(T) = -1$, Nilai-nilai eigen $T$ adalah $1$ dan $-1$."