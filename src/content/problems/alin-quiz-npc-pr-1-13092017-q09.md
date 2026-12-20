---
id: "alin-quiz-npc-pr-1-13092017-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 9
question_label: "B.4"
points: 3
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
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

4. [3] A adalah matriks persegi yang memiliki invers, maka SPL Ax=b memiliki solusi tunggal.

## Hint

Multiply the equation by $A^{-1}$ and ask whether two solutions could differ.

## Solution

If $A$ is invertible then $\mathbf{x} = A^{-1}\mathbf{b}$ is a solution, since $A(A^{-1}\mathbf{b}) = \mathbf{b}$.

For uniqueness, let $\mathbf{x}$ and $\mathbf{y}$ both solve $A\mathbf{x} = \mathbf{b} = A\mathbf{y}$. Then $A(\mathbf{x} - \mathbf{y}) = 0$, and multiplying by $A^{-1}$ gives $\mathbf{x} - \mathbf{y} = 0$. So the solution is unique for every $\mathbf{b}$, and the statement is **Benar** (true).