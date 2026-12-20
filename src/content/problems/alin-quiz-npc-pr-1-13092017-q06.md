---
id: "alin-quiz-npc-pr-1-13092017-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 6
question_label: "B.1"
points: 3
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

1. [3] Hasil reduksi sebuah matriks augmented dari suatu SPL adalah matriks identitas, maka SPL tersebut memiliki satu solusi.

## Hint

Think about what the identity in the augmented matrix says about the pivots and about the right-hand side.

## Solution

If the augmented matrix reduces to the identity, then the coefficient matrix has reduced to $I$ and the last column has reduced to $0$, so the system is equivalent to $I\mathbf{x} = 0$. That has exactly one solution, $\mathbf{x} = 0$.

In general, a consistent system whose coefficient matrix has a pivot in every column has exactly one solution, because no variable is free. Hence the statement is **Benar** (true).