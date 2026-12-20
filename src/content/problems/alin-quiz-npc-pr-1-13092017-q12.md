---
id: "alin-quiz-npc-pr-1-13092017-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 12
question_label: "B.7"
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
correct_choice: "BENAR"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-1-13092017-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

7. [3] Invers dari matriks $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}$ adalah dirinya sendiri.

## Hint

Compute the square of the matrix. A matrix that squares to the identity is its own inverse.

## Solution

Let $M = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}$. It is diagonal, and squaring a diagonal matrix squares each diagonal entry:

$$M^2 = \begin{bmatrix} 1^2 & 0 & 0 \\ 0 & 1^2 & 0 \\ 0 & 0 & (-1)^2 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = I.$$

Since $M \cdot M = I$, the inverse of $M$ is $M$ itself. The statement is **Benar** (true).