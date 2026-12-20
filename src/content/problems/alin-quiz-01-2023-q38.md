---
id: "alin-quiz-01-2023-q38"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 38
question_label: "38"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 37)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 37)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Matriks berikut ini menyajikan SPL dengan tak hingga banyak solusi:

$$\begin{pmatrix} 1 & 0 & 0 & 10 \\ 2 & 2 & 0 & 5 \\ 3 & 2 & 1 & 15 \end{pmatrix}$$

Select one:

True

False

## Hint

Row-reduce the matrix and count the pivots.

## Solution

Reduce:

$$\begin{pmatrix} 1 & 0 & 0 & 10 \\ 2 & 2 & 0 & 5 \\ 3 & 2 & 1 & 15 \end{pmatrix} \to \begin{pmatrix} 1 & 0 & 0 & 10 \\ 0 & 2 & 0 & -15 \\ 0 & 2 & 1 & -15 \end{pmatrix} \to \begin{pmatrix} 1 & 0 & 0 & 10 \\ 0 & 2 & 0 & -15 \\ 0 & 0 & 1 & 0 \end{pmatrix}.$$

There are three pivots for three unknowns, so the solution is unique, namely $(10, -15/2, 0)$. The system does not have infinitely many solutions, so the statement is False.

## Rubric Notes

Moodle review: Question 38, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): False.
