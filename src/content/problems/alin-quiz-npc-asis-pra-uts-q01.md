---
id: "alin-quiz-npc-asis-pra-uts-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 1
question_label: "1"
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "A"
    text: '$\begin{bmatrix} 1 & 2 & 9 & 2 \\ 7 & 5 & 4 & 3 \\ 0 & 0 & 0 & 1 \end{bmatrix}$'
  - key: "B"
    text: '$\begin{bmatrix} 1 & 2 & 0 & 2 \\ 0 & 3 & 4 & 0 \\ 4 & 0 & 0 & 1 \end{bmatrix}$'
  - key: "C"
    text: '$\begin{bmatrix} 1 & 2 & 0 & 2 \\ 7 & 0 & 4 & 2 \\ 0 & 2 & 1 & 3 \end{bmatrix}$'
  - key: "D"
    text: '$\begin{bmatrix} 1 & 0 & 1 & 1 \\ 1 & 1 & 4 & 4 \\ 0 & 2 & 6 & 3 \end{bmatrix}$'
correct_choice: "A"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
  - "The printed key is A, whose coefficient matrix has a zero row. Option D's coefficient matrix is also singular (determinant 0), so the item has a second defensible exception."
---

## Problem

1. Matriks augmented berikut ini solusi SPL nya dapat diselesaikan dengan menggunakan invers matriks koefisiennya, kecuali…

A. $$\begin{bmatrix} 1 & 2 & 9 & 2 \\ 7 & 5 & 4 & 3 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

B. $$\begin{bmatrix} 1 & 2 & 0 & 2 \\ 0 & 3 & 4 & 0 \\ 4 & 0 & 0 & 1 \end{bmatrix}$$

C. $$\begin{bmatrix} 1 & 2 & 0 & 2 \\ 7 & 0 & 4 & 2 \\ 0 & 2 & 1 & 3 \end{bmatrix}$$

D. $$\begin{bmatrix} 1 & 0 & 1 & 1 \\ 1 & 1 & 4 & 4 \\ 0 & 2 & 6 & 3 \end{bmatrix}$$

## Hint

Write each augmented matrix as $[A \mid b]$. The inverse method applies exactly when $A$ is invertible. Compute the determinant of the left $3 \times 3$ block.

## Solution

Each augmented matrix has three rows and three unknowns, so the coefficient matrix is the left $3 \times 3$ block. The system can be solved as $x = A^{-1}b$ exactly when that block is invertible.

- A: the coefficient matrix has a zero row, so $\det = 0$ and the system is also inconsistent (the last row reads $0 = 1$).
- B: $\det = 32$.
- C: $\det = -22$.
- D: $\det = 0$, and the system is inconsistent as well.

B and C have invertible coefficient matrices. A is the choice the key marks, and its zero row is the reason the slide gives. Option D is a second edge case, since its coefficient matrix is singular too.

## Rubric Notes

Official answer (printed on the slide): A.
