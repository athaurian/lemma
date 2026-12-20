---
id: "alin-quiz-02-2023-q22"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 22
question_label: "22"
points: 1
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Jika bentuk eselon baris terduksi dari $A$ mempunyai baris nol, maka $\det(A) = 0$.

True

False

## Hint

A determinant is only defined for a square matrix. What is the shape of $A$ here?

## Solution

The statement is False as written. For a square $A$, a zero row in the reduced row echelon form means $A$ is singular, so indeed $\det(A) = 0$. But $A$ need not be square: for $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ the RREF has a zero row, while $\det(A)$ is not even defined. Hence the implication does not hold for every matrix $A$.

## Rubric Notes

Moodle review: Question 22, Incorrect, Mark 0.00 out of 1.00 (selected answer: True).

Lecturer note (verbatim): Ordo A belum tentu persegi.

Official answer (verbatim): False.