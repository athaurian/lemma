---
id: "alin-quiz-npc-pr-1-13092017-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 13
question_label: "B.8"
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
verification_script: "pipeline/verify/alin-quiz-npc-pr-1-13092017-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

8. [3] Diberikan matriks A dan B dengan ordo 2x2, maka $(A - B)(A + B) = A^2 - B^2$.

## Hint

Expand the product. The cross terms $AB$ and $BA$ do not cancel unless $A$ and $B$ commute.

## Solution

Expanding,

$$(A-B)(A+B) = A^2 + AB - BA - B^2,$$

which equals $A^2 - B^2$ only when $AB = BA$. That need not be true. Take $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$:

$$(A-B)(A+B) = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}, \qquad A^2 - B^2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}.$$

The two differ, so the statement is **Salah** (false).