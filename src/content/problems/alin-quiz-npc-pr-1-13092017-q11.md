---
id: "alin-quiz-npc-pr-1-13092017-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 11
question_label: "B.6"
points: 3
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-1-13092017-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

6. [3] Diberikan matriks A dan B dengan ordo 2x2, maka $(A + B)^2 = A^2 + 2AB + B^2$

## Hint

Expand $(A+B)(A+B)$ without assuming that $A$ and $B$ commute.

## Solution

Expanding the left-hand side gives

$$(A+B)^2 = (A+B)(A+B) = A^2 + AB + BA + B^2.$$

This equals $A^2 + 2AB + B^2$ only when $AB = BA$, which need not be true for $2 \times 2$ matrices. For example, with $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$,

$$(A+B)^2 = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}, \qquad A^2 + 2AB + B^2 = \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}.$$

The two differ, so the statement is **Salah** (false).