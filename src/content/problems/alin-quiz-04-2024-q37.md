---
id: "alin-quiz-04-2024-q37"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 37
question_label: "37"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 4 (06 Desember 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 4 2024 bahas.pdf (p. 2)"
has_diagram: false
---

## Problem

$A$ dapat didiagonalkan, maka diagonalisasi $A$ adalah tunggal.

## Hint

Try multiplying the diagonalizing matrix by a nonzero scalar, or permuting its columns.

## Solution

The claim fails. If $A = PDP^{-1}$, then for any nonzero scalar $k$ also $A = (kP)D(kP)^{-1}$, and permuting the columns of $P$ together with the diagonal entries of $D$ gives another diagonalization. The diagonalization is therefore not unique. False.

## Rubric Notes

The official answer key states: "The correct answer is 'False'." (1.00/1.00 marks).
