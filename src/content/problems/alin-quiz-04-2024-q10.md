---
id: "alin-quiz-04-2024-q10"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 10
question_label: "10"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$i$ dan $-i$"
  - key: "b"
    text: "$1$ dan $-1$"
  - key: "c"
    text: "tidak mempunyai nilai eigen"
  - key: "d"
    text: "$0$"
correct_choice: "a"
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

Diberikan matriks $A = \begin{bmatrix}0&1\\-1&0\end{bmatrix}$. Berikut ini merupakan nilai eigen dari $A$ yaitu...

## Hint

Solve $\det(A - \lambda I) = 0$ for this $2\times2$ matrix.

## Solution

$A - \lambda I = \begin{bmatrix}-\lambda&1\\-1&-\lambda\end{bmatrix}$, so $\det(A-\lambda I) = (-\lambda)(-\lambda) - (1)(-1) = \lambda^2 + 1$. Setting it to zero gives $\lambda^2 = -1$, hence $\lambda = i$ or $\lambda = -i$. The correct choice is (a).

## Rubric Notes

The official answer key states: "The correct answer is: $i$ dan $-i$." (1.00/1.00 marks).
