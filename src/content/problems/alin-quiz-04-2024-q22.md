---
id: "alin-quiz-04-2024-q22"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 22
question_label: "22"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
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

Matriks $A$ berordo $4\times4$ dan dapat didiagonalkan, maka pasti $A$ mempunyai inverse.

## Hint

Diagonalizable only needs a full set of eigenvectors. What happens to invertibility when one eigenvalue is zero?

## Solution

The claim fails. The matrix $A = \operatorname{diag}(0,1,2,3)$ is diagonal, hence diagonalizable, but its determinant is $0$ and it has no inverse. Diagonalizability does not prevent $0$ from being an eigenvalue. False.

## Rubric Notes

The official answer key states: "The correct answer is 'False'." (1.00/1.00 marks).
