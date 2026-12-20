---
id: "alin-quiz-01-2024-q03"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 3
question_label: "3"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Mempunyai tepat satu solusi"
  - key: "b"
    text: "Tidak konsisten"
  - key: "c"
    text: "Semua jawaban lainnya bisa benar"
  - key: "d"
    text: "Mempunyai tak hingga banyak solusi"
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 3)"
has_diagram: false
has_illegible: false
---

## Problem

Diberikan sistem persamaan linear $A\mathbf{x} = \mathbf{b}$, $A$ matriks berordo $5 \times 2$, maka sistem persamaan tersebut

## Hint

A $5 \times 2$ matrix has at most two pivots. The constant column decides consistency.

## Solution

$A$ is $5 \times 2$, so it has at most two pivots.

- If the augmented matrix $[A \mid \mathbf{b}]$ has a pivot in the last column, the system is inconsistent.
- If $\operatorname{rank}(A) = 2$ and $[A \mid \mathbf{b}]$ has no pivot in the last column, the two unknowns are basic and the solution is unique.
- If $\operatorname{rank}(A) \le 1$ and the system is consistent, at least one unknown is free and there are infinitely many solutions.

All three outcomes occur for suitable $A$ and $\mathbf{b}$ (for example $A$ with two independent columns and a compatible $\mathbf{b}$ gives uniqueness, while $\mathbf{b} = \mathbf{0}$ with dependent columns gives infinitely many). No single outcome is forced, so the correct choice is c, "Semua jawaban lainnya bisa benar".

## Rubric Notes

Moodle review: Question 3, Correct (1.00/1.00). Accepted answer: Semua jawaban lainnya bisa benar.
