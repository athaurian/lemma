---
id: "alin-quiz-01-2023-q14"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 14
question_label: "14"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Semua jawaban lainnya benar'
  - key: 'b'
    text: 'Tidak konsisten'
  - key: 'c'
    text: 'Mempunyai tepat satu solusi'
  - key: 'd'
    text: 'Mempunyai tak hingga banyak solusi'
correct_choice: 'a'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 13)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 13)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Diberikan sistem persamaan linear $Ax = b$, $A$ matriks berordo $5 \times 2$, maka yang mungkin adalah

a. Semua jawaban lainnya benar

b. Tidak konsisten

c. Mempunyai tepat satu solusi

d. Mempunyai tak hingga banyak solusi

## Hint

The system is over-determined (5 equations, 2 unknowns). Consider what the rank can be.

## Solution

$A$ is $5 \times 2$, so $\operatorname{rank}(A) \le 2$.

- If the rank of the augmented matrix exceeds the rank of $A$, the system is inconsistent (b).
- If $\operatorname{rank}(A) = 2$ and the system is consistent, there is no free variable and the solution is unique (c).
- If $\operatorname{rank}(A) = 1$ (or $0$) and the system is consistent, there is at least one free variable, hence infinitely many solutions (d).

All three outcomes can occur, so a is the answer.

## Rubric Notes

Moodle review: Question 14, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Semua jawaban lainnya benar.
