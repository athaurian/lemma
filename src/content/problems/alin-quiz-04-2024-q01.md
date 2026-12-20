---
id: "alin-quiz-04-2024-q01"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 1
question_label: "1"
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
correct_choice: "True"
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

$A$ similar dengan $B$, $B$ similar dengan $C$, maka $A$ similar dengan $C$.

## Hint

Similarity means a change of basis, $B = P^{-1}AP$. Chain the two changes of basis.

## Solution

Since $A$ similar dengan $B$, we can write $B = P^{-1}AP$ for an invertible matrix $P$. Since $B$ similar dengan $C$, we can write $C = Q^{-1}BQ$ for an invertible matrix $Q$. Substituting the first relation into the second gives $C = Q^{-1}P^{-1}APQ = (PQ)^{-1}A(PQ)$. The product $PQ$ is invertible, so $A$ similar dengan $C$. The statement is true.

## Rubric Notes

The official answer key states: "The correct answer is 'True'." (1.00/1.00 marks).

