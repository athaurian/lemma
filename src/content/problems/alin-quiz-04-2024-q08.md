---
id: "alin-quiz-04-2024-q08"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 8
question_label: "8"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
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

Diberikan $A = \begin{bmatrix}2&2\\2&2\end{bmatrix}$ maka $2$ adalah nilai eigen dari $A$.

## Hint

Compute the characteristic polynomial $\det(A - \lambda I)$ of this $2\times2$ matrix.

## Solution

Here $A - \lambda I = \begin{bmatrix}2-\lambda&2\\2&2-\lambda\end{bmatrix}$, so $\det(A-\lambda I) = (2-\lambda)^2 - 4 = \lambda^2 - 4\lambda = \lambda(\lambda-4)$. The eigenvalues are $0$ and $4$, hence $2$ is not an eigenvalue. False.

## Rubric Notes

The official answer key states: "The correct answer is 'False'." (1.00/1.00 marks).
