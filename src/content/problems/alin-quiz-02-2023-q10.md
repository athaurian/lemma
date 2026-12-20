---
id: "alin-quiz-02-2023-q10"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 10
question_label: "10"
points: 1
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Bentuk eselon baris terduksi dari $A$ adalah $I$'
  - key: 'b'
    text: 'Solusi SPL $Ax = b$ ada'
  - key: 'c'
    text: '$A$ merupakan hasil kali matriks-matriks elementer'
  - key: 'd'
    text: 'SPL homogen $Ax = 0$ memiliki solusi trivial saja'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

$A$ adalah matriks berukuran $n \times n$. Kalimat berikut ini yang TIDAK ekuivalen dengan: '$\det(A) > 0$ atau $\det(A) < 0$' adalah

a. Bentuk eselon baris terduksi dari $A$ adalah $I$

b. Solusi SPL $Ax = b$ ada

c. $A$ merupakan hasil kali matriks-matriks elementer

d. SPL homogen $Ax = 0$ memiliki solusi trivial saja

## Hint

The condition $\det(A) > 0$ or $\det(A) < 0$ is just $\det(A) \neq 0$. Which listed statement can still hold when $A$ is singular?

## Solution

The condition is $\det(A) \neq 0$, i.e. $A$ is invertible. Invertibility is equivalent to: reduced row echelon form $I$ (a), being a product of elementary matrices (c), and $Ax = 0$ having only the trivial solution (d).

Option b is weaker: $Ax = b$ may be consistent for some $b$ even when $A$ is singular, e.g. $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ and $b = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. Hence b is the non-equivalent statement.

## Rubric Notes

Moodle review: Question 10, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Solusi SPL $Ax = b$ ada