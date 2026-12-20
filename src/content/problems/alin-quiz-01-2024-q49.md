---
id: "alin-quiz-01-2024-q49"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 49
question_label: "49"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 37)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 37)"
has_diagram: false
has_illegible: false
---

## Problem

$A$ dan $B$ berordo sama dan mempunyai bentuk eselon baris yang berbeda, maka bentuk eselon baris tereduksinya pasti juga berbeda.

## Hint

Echelon form is not unique, but the reduced one is.

## Solution

Two matrices can have different (non-reduced) echelon forms yet the same reduced row echelon form, because the RREF is unique. For example

$$A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$$

are both in echelon form and are different, but both reduce to $I$. The statement is False.

## Rubric Notes

Moodle review: Question 49, Correct (1.00/1.00). Accepted answer: False.
