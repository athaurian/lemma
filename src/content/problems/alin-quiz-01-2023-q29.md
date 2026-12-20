---
id: "alin-quiz-01-2023-q29"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 29
question_label: "29"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Jika $A$ adalah matriks diagonal dan juga merupakan matriks augmented dari suatu spl maka spl tersebut memiliki solusi tidak tunggal'
  - key: 'b'
    text: 'Jika $A$ adalah matriks berbentuk eselon baris maka spl $Ax=b$ memiliki solusi tunggal'
  - key: 'c'
    text: 'Jika $A$ berordo $3 \times 2$ dengan $(A)_{12} = 0$ dan $(A)_{ij} = 1$ untuk $i = j$ maka spl $A^{T}x=b$ memiliki solusi tidak tunggal'
  - key: 'd'
    text: 'Jika $A$ adalah matriks segitiga atas maka spl $Ax=b$ memiliki solusi tunggal'
correct_choice: 'c'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 28)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 28)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Manakah pernyataan di bawah ini yang pasti benar

a. Jika $A$ adalah matriks diagonal dan juga merupakan matriks augmented dari suatu spl maka spl tersebut memiliki solusi tidak tunggal

b. Jika $A$ adalah matriks berbentuk eselon baris maka spl $Ax=b$ memiliki solusi tunggal

c. Jika $A$ berordo $3 \times 2$ dengan $(A)_{12} = 0$ dan $(A)_{ij} = 1$ untuk $i = j$ maka spl $A^{T}x=b$ memiliki solusi tidak tunggal

d. Jika $A$ adalah matriks segitiga atas maka spl $Ax=b$ memiliki solusi tunggal

## Hint

Test each claim with a small matrix. For c, write $A^{T}$ explicitly and count equations against unknowns.

## Solution

For c, the conditions give

$$A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad A^{T} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}.$$

The system $A^{T}x = b$ has 2 equations and 3 unknowns. The two rows of $A^{T}$ are linearly independent, so the system is consistent for every $b \in \mathbb{R}^{2}$, and with a free variable it has infinitely many solutions. Hence it never has a unique solution, and c is definitely true.

The others fail:

- a: $A = I$ is diagonal and as an augmented matrix it gives a unique solution.
- b: $\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ is in echelon form, but $Ax = b$ can be inconsistent.
- d: $\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ is upper triangular, yet $Ax = b$ need not have a unique solution.

## Rubric Notes

Moodle review: Question 29, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Jika $A$ berordo $3 \times 2$ dengan $(A)_{12} = 0$ dan $(A)_{ij} = 1$ untuk $i = j$ maka spl $A^{T}x=b$ memiliki solusi tidak tunggal.
