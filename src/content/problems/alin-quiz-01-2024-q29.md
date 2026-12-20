---
id: "alin-quiz-01-2024-q29"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 29
question_label: "29"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 23)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 23)"
has_diagram: false
has_illegible: false
---

## Problem

Jika $A$ matriks persegi dan $A\mathbf{x} = \mathbf{0}$ mempunyai solusi trivial saja, maka $A^{T}\mathbf{x} = \mathbf{b}$ memiliki tepat satu solusi.

## Hint

A square matrix with only the trivial null solution is invertible, and so is its transpose.

## Solution

If $A\mathbf{x} = \mathbf{0}$ has only the trivial solution, the columns of $A$ are independent. For a square matrix this means $A$ is invertible. Then $A^{T}$ is invertible as well, with $(A^{T})^{-1} = (A^{-1})^{T}$, so for every $\mathbf{b}$ the system $A^{T}\mathbf{x} = \mathbf{b}$ has the unique solution

$$\mathbf{x} = (A^{T})^{-1}\mathbf{b} = (A^{-1})^{T}\mathbf{b}.$$

The statement is True.

## Rubric Notes

Moodle review: Question 29, Correct (1.00/1.00). Accepted answer: True.
