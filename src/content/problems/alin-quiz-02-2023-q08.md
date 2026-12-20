---
id: "alin-quiz-02-2023-q08"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 8
question_label: "8"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$A = B^T$'
  - key: 'b'
    text: '$A = B$'
  - key: 'c'
    text: 'Semua jawaban lainnya belum tentu berlaku'
  - key: 'd'
    text: '$A$ dan $B$ berordo sama'
  - key: 'e'
    text: '$A^{-1} = B^{-1}$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

$A$ dan $B$ mempunyai determinan sama, maka dapat disimpulkan

a. $A = B^T$

b. $A = B$

c. Semua jawaban lainnya belum tentu berlaku

d. $A$ dan $B$ berordo sama

e. $A^{-1} = B^{-1}$

## Hint

Equal determinants say nothing about the entries. Try to build a single pair of matrices that breaks every other option.

## Solution

Equal determinants do not force any of the listed relations. Take $A = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$: both have determinant $2$, yet $A \neq B^T$, $A \neq B$ and $A^{-1} \neq B^{-1}$. Orders may also differ, e.g. $[2]$ and $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$, so even d fails. Hence c.

## Rubric Notes

Moodle review: Question 8, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Semua jawaban lainnya belum tentu berlaku