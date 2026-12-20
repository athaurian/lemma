---
id: "alin-quiz-04-2024-q35"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 35
question_label: "35"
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

Vektor $u$ dan $v$ merupakan vektor eigen dari $A$ yang bersesuaian dengan nilai eigen yang sama; maka $u$ dan $v$ pasti bergantung linear.

## Hint

One eigenspace can have dimension larger than one. Look for two independent eigenvectors with the same eigenvalue.

## Solution

The claim fails. For $A = I_2$ every nonzero vector is an eigenvector with eigenvalue $1$, and $u = e_1$, $v = e_2$ are linearly independent. Eigenvectors that share an eigenvalue may be either independent or dependent, only distinct eigenvalues force independence. False.

## Rubric Notes

The official answer key states: "The correct answer is 'False'." (1.00/1.00 marks).
