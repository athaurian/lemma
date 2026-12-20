---
id: "alin-quiz-04-2024-q23"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 23
question_label: "23"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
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

$T$ adalah proyeksi ortogonal pada sumbu-$y$ di $R^2$, maka $[T] = \begin{bmatrix}-1&0\\0&1\end{bmatrix}$.

## Hint

Find where the projection sends $e_1$ and $e_2$, then use those images as columns.

## Solution

Orthogonal projection onto the $y$-axis sends $(x,y)$ to $(0,y)$, so $T(e_1) = (0,0)$ and $T(e_2) = (0,1)$. The standard matrix is $\begin{bmatrix}0&0\\0&1\end{bmatrix}$. The displayed matrix $\begin{bmatrix}-1&0\\0&1\end{bmatrix}$ is the reflection in the $y$-axis instead. False.

## Rubric Notes

The official answer key states: "The correct answer is 'False'." (1.00/1.00 marks).
