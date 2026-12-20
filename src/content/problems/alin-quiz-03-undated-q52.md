---
id: 'alin-quiz-03-undated-q52'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 52
question_label: '52'
points: 1
language: "id"
topics:
  - 'matrix-algebra'
  - 'vector-spaces'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: 'False'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 26)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Himpunan semua matriks $2 \times 2$ yang tidak mempunyai inverse merupakan subruang dari himpunan semua matriks $2 \times 2$.

## Hint

Check closure under addition with two singular matrices whose sum is invertible.

## Solution

False. $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ and $\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ are both singular, but their sum is the identity $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, which is invertible. So the set is not closed under addition. It is also not closed under scalar multiplication: multiplying a singular nonzero matrix by $0$ gives the zero matrix (still singular), but the point is the addition failure.
