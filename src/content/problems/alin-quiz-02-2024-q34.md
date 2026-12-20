---
id: "alin-quiz-02-2024-q34"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 34
question_label: "34"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
---
## Problem

Untuk setiap matriks persegi $A$, maka $A \cdot \operatorname{adj}(A)$ adalah matriks diagonal.

## Hint

Use the identity $A \operatorname{adj}(A) = \det(A) I$.

## Solution

The statement is **True**. For every square matrix $A$, $A \operatorname{adj}(A) = \operatorname{adj}(A) A = \det(A)I$, and a scalar multiple of the identity is a diagonal matrix (in particular the zero matrix when $\det(A) = 0$).

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is 'True'.

Re-checked with SymPy: $A \operatorname{adj}(A) - \det(A)I = 0$ for a sample $3 \times 3$ matrix.
