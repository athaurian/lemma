---
id: "alin-quiz-02-2024-q15"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 15
question_label: "15"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
---
## Problem

$\det(A) = 3$, $A$ berordo $3 \times 3$, maka $\det(A \cdot \operatorname{adj}(A)) = 27$

## Hint

Recall the identity $A \operatorname{adj}(A) = \det(A) I$.

## Solution

The statement is **True**. For any square matrix, $A \operatorname{adj}(A) = \det(A)I$. Here this is $3I_3$, whose determinant is $3^3 = 27$. Equivalently $\det(A\operatorname{adj}(A)) = \det(A)\det(\operatorname{adj}(A)) = 3 \cdot 3^2 = 27$.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is 'True'.

Re-checked with SymPy: for a $3 \times 3$ matrix with $\det(A) = 3$, $\det(A\operatorname{adj}(A)) = 27 = \det(A)^3$.
