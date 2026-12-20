---
id: "alin-quiz-04-2024-q31"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 31
question_label: "31"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Terdapat basis $R^n$ yang terdiri atas vektor-vektor eigen dari $A$"
  - key: "b"
    text: "$A^{-1}$ pasti ada dan dapat didiagonalkan"
  - key: "c"
    text: "$P^{-1}A^3P = D^3$"
  - key: "d"
    text: "Multiplisitas geometri setiap nilai eigen sama dengan multiplisitas aljabarnya"
correct_choice: "b"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 4 (06 Desember 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 4 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

$A$ adalah matriks yang dapat didiagonalkan oleh matriks $P$ sedemikian hingga $P^{-1}AP = D$. Maka kalimat berikut ini yang mungkin SALAH adalah...

## Hint

Which of the four claims needs $A$ to be invertible, and is that guaranteed by diagonalizability?

## Solution

Since $A = PDP^{-1}$ with $D$ diagonal: the columns of $P$ form an eigenvector basis, so (a) holds. Also $A^3 = PD^3P^{-1}$, so $P^{-1}A^3P = D^3$ and (c) holds. Diagonalizability means each geometric multiplicity equals its algebraic multiplicity, so (d) holds. But $A^{-1}$ exists only when $A$ is invertible, and a diagonalizable matrix can be singular, for example $A = \operatorname{diag}(0,1)$. So (b) can be false.

## Rubric Notes

The official answer key states: "The correct answer is: $A^{-1}$ pasti ada dan dapat didiagonalkan." (1.00/1.00 marks).
