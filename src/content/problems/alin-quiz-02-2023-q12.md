---
id: "alin-quiz-02-2023-q12"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 12
question_label: "12"
points: 1
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'SPL $A^T x = b$ memiliki tak hingga banyak solusi'
  - key: 'b'
    text: 'SPL $Ax = b$ dapat diselesaikan dengan Aturan Cramer'
  - key: 'c'
    text: 'EBT($A$) tidak memiliki baris nol'
  - key: 'd'
    text: '$A$ dapat dinyatakan sebagai hasil kali matriks-matriks elementer'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Diketahui bahwa $\det(A) = 10$, maka berikut ini pernyataan yang salah adalah

a. SPL $A^T x = b$ memiliki tak hingga banyak solusi

b. SPL $Ax = b$ dapat diselesaikan dengan Aturan Cramer

c. EBT($A$) tidak memiliki baris nol

d. $A$ dapat dinyatakan sebagai hasil kali matriks-matriks elementer

## Hint

$\det(A) = 10 \neq 0$ makes both $A$ and $A^T$ invertible. How many solutions does an invertible system have?

## Solution

$\det(A) = 10 \neq 0$ means $A$ is invertible, and so is $A^T$. Therefore $A^T x = b$ has exactly one solution for every $b$, not infinitely many, so a is the false statement.

The rest are true: $Ax = b$ has a unique solution, so Cramer's rule applies (b); the reduced row echelon form of $A$ is $I$, with no zero row (c); and an invertible matrix is a product of elementary matrices (d).

## Rubric Notes

Moodle review: Question 12, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): SPL $A^T x = b$ memiliki tak hingga banyak solusi