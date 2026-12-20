---
id: "alin-quiz-02-2024-q38"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 38
question_label: "38"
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

Diketahui $A$ dan $B$ berordo $n \times n$ dan $\det(AB) = \frac{1}{3}$, maka dapat dipastikan SPL $Ax = b$ mempunyai solusi tunggal.

## Hint

Use $\det(AB) = \det(A)\det(B)$.

## Solution

The statement is **True**. Since $\det(A)\det(B) = \frac{1}{3} \neq 0$, both factors are nonzero, in particular $\det(A) \neq 0$. Hence $A$ is invertible, and $Ax = b$ has the unique solution $x = A^{-1}b$ for every $b$.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is 'True'.
