---
id: "alin-quiz-01-2024-q39"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 39
question_label: "39"
points: 1
language: "id"
topics:
  - "linear-systems"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 32)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 32)"
has_diagram: false
has_illegible: false
---

## Problem

Dalam menyelesaikan SPL homogen, kita cukup mereduksi matriks koefisiennya saja.

## Hint

What happens to the constant column of a homogeneous system under row operations?

## Solution

For $A\mathbf{x} = \mathbf{0}$ the augmented matrix is $[A \mid \mathbf{0}]$. Elementary row operations mix rows, but the last column stays zero, so $[A \mid \mathbf{0}]$ is row equivalent to $[\operatorname{RREF}(A) \mid \mathbf{0}]$. The solutions are read off from $\operatorname{RREF}(A)$ alone, so reducing the coefficient matrix suffices. The statement is True.

## Rubric Notes

Moodle review: Question 39, Correct (1.00/1.00). Accepted answer: True.
