---
id: "alin-quiz-01-2023-q20"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 20
question_label: "20"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Semua jawaban di atas bisa benar'
  - key: 'b'
    text: 'Mempunyai tak hingga banyak solusi'
  - key: 'c'
    text: 'Tidak konsisten'
  - key: 'd'
    text: 'Mempunyai tepat satu solusi'
correct_choice: 'd'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 19)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 19)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Diberikan sistem persamaan linear $Ax = b$, $A$ matriks berordo $4 \times 6$, maka berikut ini yang pasti SALAH

a. Semua jawaban di atas bisa benar

b. Mempunyai tak hingga banyak solusi

c. Tidak konsisten

d. Mempunyai tepat satu solusi

## Hint

The matrix has fewer rows than columns, so a consistent system always leaves free variables. What does that rule out?

## Solution

$A$ is $4 \times 6$, so $\operatorname{rank}(A) \le 4$ and there are $6 - \operatorname{rank}(A) \ge 2$ free variables whenever the system is consistent. A consistent system therefore has infinitely many solutions, never exactly one.

The possible cases are inconsistent (c) and infinitely many solutions (b), so the impossible claim is d.

## Rubric Notes

Moodle review: Question 20, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Mempunyai tepat satu solusi.
