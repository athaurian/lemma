---
id: "alin-quiz-01-2024-q02"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 2
question_label: "2"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Tidak mempunyai solusi"
  - key: "b"
    text: "Mempunyai tak hingga banyak solusi"
  - key: "c"
    text: "Mempunyai solusi tunggal"
  - key: "d"
    text: "Semua kemungkinan lainnya bisa benar"
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 2)"
has_diagram: false
has_illegible: false
---

## Problem

Bentuk eselon baris terduksi dari matriks augmented suatu sistem persamaan linear berupa matriks identitas, maka sistem persamaan linear tersebut

## Hint

Look at the last row of an identity augmented matrix: it encodes the equation $0 = 1$.

## Solution

Suppose the augmented matrix has $m$ rows. If its reduced row echelon form is the $m \times m$ identity matrix, then the last row is

$$(0,\ 0,\ \dots,\ 0 \mid 1),$$

which represents the equation $0 = 1$. No values of the unknowns can satisfy it, so the system is inconsistent: it has no solution.

The first two options describe consistent systems, and the last option would include "no solution", but the identity form rules out every other case. The correct choice is a.

## Rubric Notes

Moodle review: Question 2, Correct (1.00/1.00). Accepted answer: Tidak mempunyai solusi.
