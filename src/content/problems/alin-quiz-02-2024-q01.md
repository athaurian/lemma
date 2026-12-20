---
id: "alin-quiz-02-2024-q01"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 1
question_label: "1"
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
correct_choice: "False"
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

$A$ dan $B$ ekuivalen baris, maka $\det(A)$ pasti sama dengan $\det(B)$.

## Hint

Row equivalence allows row swaps and row scaling. Track how each elementary row operation affects the determinant.

## Solution

The statement is **False**. If $B$ is obtained from $A$ by elementary row operations, then $\det(B) = c\det(A)$ for some nonzero constant $c$: a row swap multiplies the determinant by $-1$, adding a multiple of one row to another leaves it unchanged, and multiplying a row by $k$ multiplies it by $k$. For example $I_2$ and $2I_2$ are row equivalent, yet $\det(I_2) = 1$ while $\det(2I_2) = 4$.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is 'False'.
