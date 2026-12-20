---
id: "alin-quiz-01-2024-q10"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 10
question_label: "10"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 7)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 7)"
has_diagram: false
has_illegible: false
---

## Problem

$A, B, C$ matriks persegi dan $A$ mempunyai inverse. Jika $BA = CA$, maka $B = C$.

## Hint

Multiply the equality by $A^{-1}$ from the right.

## Solution

From $BA = CA$ we get $(B - C)A = O$. Multiplying on the right by $A^{-1}$,

$$(B - C)A A^{-1} = O A^{-1} \implies B - C = O,$$

so $B = C$. The statement is True. (Without the invertibility of $A$ it can fail, for example $A = O$.)

## Rubric Notes

Moodle review: Question 10, Correct (1.00/1.00). Accepted answer: True.
