---
id: "alin-quiz-01-2024-q06"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 6
question_label: "6"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 4)"
has_diagram: false
has_illegible: false
---

## Problem

$A$ matriks persegi dan $A\mathbf{x} = \mathbf{b}$ tidak konsisten, maka $A\mathbf{x} = \mathbf{0}$ mempunyai tak hingga banyak solusi.

## Hint

If $A$ were invertible, the system $A\mathbf{x} = \mathbf{b}$ would always be solvable.

## Solution

If $A$ were invertible, then $\mathbf{x} = A^{-1}\mathbf{b}$ would solve $A\mathbf{x} = \mathbf{b}$, contradicting inconsistency. Hence $A$ is singular.

A singular $n \times n$ matrix has rank less than $n$, so $A\mathbf{x} = \mathbf{0}$ has at least one free variable and therefore infinitely many solutions. The statement is True.

## Rubric Notes

Moodle review: Question 6, Correct (1.00/1.00). Accepted answer: True.
