---
id: "alin-worksheet-npc-asistensi-1-alin-q07"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 7
question_label: "Slide 11"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 11)"
rubric_files: []
has_diagram: false
---

## Problem

Sistem persamaan linear dengan 5 persamaan dan 2 unknown tidak mungkin konsisten dengan tepat satu solusi.

## Hint

To refute "tidak mungkin", build one example. Five equations in two unknowns only need to agree on a single point $(x, y)$.

## Solution

Salah (False). The deck gives a counterexample:

$$\begin{aligned} x + y &= 3 \\ x - y &= 1 \\ 2x + 2y &= 6 \\ x + 2y &= 4 \\ x - 2y &= 0 \end{aligned}$$

Solving the first two equations gives $x = 2$ and $y = 1$. Substituting into the remaining equations: $2(2) + 2(1) = 6$, $2 + 2(1) = 4$, and $2 - 2(1) = 0$, all satisfied. So this 5-equation, 2-unknown system is consistent with exactly one solution, $(x, y) = (2, 1)$.

More equations than unknowns does not prevent a unique solution. What can happen depends on the ranks: the system is inconsistent when the rank of the augmented matrix exceeds the rank of the coefficient matrix, has a unique solution when both ranks equal the number of unknowns, and has infinitely many solutions when they are equal but smaller.
