---
id: "alin-quiz-01-2023-q18"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 18
question_label: "18"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Tidak mempunyai solusi'
  - key: 'b'
    text: 'Semua kemungkinan lainnya bisa benar'
  - key: 'c'
    text: 'Mempunyai solusi tunggal'
  - key: 'd'
    text: 'Mempunyai tak hingga banyak solusi'
correct_choice: 'a'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 17)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 17)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Bentuk eselon baris terduksi dari matriks augmented suatu sistem persamaan linear berupa matriks identitas, maka sistem persamaan linear tersebut

a. Tidak mempunyai solusi

b. Semua kemungkinan lainnya bisa benar

c. Mempunyai solusi tunggal

d. Mempunyai tak hingga banyak solusi

## Hint

The augmented matrix has one more column than the number of unknowns. What does the last row of an identity matrix mean as an equation?

## Solution

Suppose the SPL has $n$ unknowns and $m$ equations, so its augmented matrix is $m \times (n+1)$. For its reduced form to be the identity matrix, we need $m = n+1$, and the last row is $(0, \ldots, 0, 1)$.

That row represents the equation $0 = 1$, which is impossible. Hence the system has no solution, option a.

## Rubric Notes

Moodle review: Question 18, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Tidak mempunyai solusi.
