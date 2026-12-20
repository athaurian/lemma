---
id: "alin-quiz-02-2024-q45"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 45
question_label: "45"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: "False"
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

Aturan Cramer dapat diterapkan untuk mentukan solusi semua SPL asalkan matriks augmented-nya mempunyai inverse.

## Hint

Which matrix in Cramer's rule must be square and invertible?

## Solution

The statement is **False**. Cramer's rule applies to a square system $Ax = b$ whose coefficient matrix $A$ is invertible, giving $x_i = \det(A_i)/\det(A)$. The augmented matrix $[A|b]$ has size $n \times (n+1)$ and therefore is never invertible, so the condition stated in the problem is not the right one.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is 'False'.
