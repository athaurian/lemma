---
id: "alin-quiz-04-2024-q38"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 38
question_label: "38"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Jika $A$ mempunyai inverse maka $B$ mempunyai inverse"
  - key: "b"
    text: '$\det(2A) = \det(A+B)$'
  - key: "c"
    text: "Jika $A$ dapat didiagonalkan maka $B^2$ juga dapat didiagonalkan"
  - key: "d"
    text: "$A^2$ dan $B^2$ similar"
correct_choice: "b"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 4 (06 Desember 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 4 2024 bahas.pdf (p. 2)"
has_diagram: false
---

## Problem

Diketahui $A, B$, dan $C$ adalah matriks-matriks persegi berukuran sama dan $A$ similar dengan $B$, maka pernyataan-pernyataan berikut BENAR, kecuali...

## Hint

Similar matrices share determinant. Use $\det(2A) = 2^n\det(A)$ for an $n\times n$ matrix.

## Solution

Similar matrices have equal determinants. (a) holds because invertibility is determined by a nonzero determinant. (c) and (d) hold because $B = P^{-1}AP$ gives $B^2 = P^{-1}A^2P$, so $B^2$ is similar to $A^2$ and inherits diagonalizability. But $\det(2A) = 2^n \det(A)$, while $\det(A+B)$ has no such relation to $\det(A)$. The exception is (b).

## Rubric Notes

The official answer key states: "The correct answer is: $\det(2A) = \det(A+B)$." (1.00/1.00 marks).
