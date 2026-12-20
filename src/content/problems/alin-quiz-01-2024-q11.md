---
id: "alin-quiz-01-2024-q11"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 11
question_label: "11"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Mempunyai tak hingga banyak solusi"
  - key: "b"
    text: "Mempunyai tepat satu solusi"
  - key: "c"
    text: "Tidak konsisten"
  - key: "d"
    text: "Semua jawaban lainnya bisa benar"
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 8)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 8)"
has_diagram: false
has_illegible: false
---

## Problem

Diberikan sistem persamaan linear $A\mathbf{x} = \mathbf{b}$, $A$ matriks berordo $4 \times 6$, maka berikut ini yang pasti SALAH adalah

## Hint

Six unknowns with only four equations leave at least two free variables whenever the system is consistent.

## Solution

$A$ is $4 \times 6$: six unknowns, four equations, so $\operatorname{rank}(A) \le 4 < 6$. If the system is consistent, at least $6 - 4 = 2$ unknowns are free, giving infinitely many solutions. If it is inconsistent, there is no solution at all.

Therefore "Mempunyai tepat satu solusi" can never happen: a unique solution would require rank $6$ in the coefficient matrix. The other options can occur for suitable $A$ and $\mathbf{b}$. The correct choice is b.

## Rubric Notes

Moodle review: Question 11, Correct (1.00/1.00). Accepted answer: Mempunyai tepat satu solusi.
