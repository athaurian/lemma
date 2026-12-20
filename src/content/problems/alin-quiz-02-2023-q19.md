---
id: "alin-quiz-02-2023-q19"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 19
question_label: "19"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'SPL $A^T x = 0$ mempunyai solusi tidak trivial'
  - key: 'b'
    text: 'SPL $A^{-1} x = b$ mempunyai solusi $x = Ab$'
  - key: 'c'
    text: '$A^{-1} = E_4^{-1} E_3^{-1} E_2^{-1} E_1^{-1}$'
  - key: 'd'
    text: '$EBT(A^{-1}) = EBT(A)$'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Diketahui $A = E_1 E_2 E_3 E_4$ dengan $E_1$, $E_2$, $E_3$, $E_4$ adalah matriks - matriks elementer. Maka pernyataan berikut ini yang SALAH adalah

a. SPL $A^T x = 0$ mempunyai solusi tidak trivial

b. SPL $A^{-1} x = b$ mempunyai solusi $x = Ab$

c. $A^{-1} = E_4^{-1} E_3^{-1} E_2^{-1} E_1^{-1}$

d. $EBT(A^{-1}) = EBT(A)$

## Hint

Every elementary matrix is invertible, so $A$ is invertible. What does that say about the null space of $A^T$?

## Solution

A product of elementary matrices is invertible, so $A$ and $A^T$ are invertible. Hence $A^T x = 0$ has only the trivial solution, and statement a is false.

The rest hold: multiplying $A^{-1} x = b$ by $A$ gives $x = Ab$ (b); inverting a product reverses the order, $A^{-1} = E_4^{-1} E_3^{-1} E_2^{-1} E_1^{-1}$ (c); and both $A$ and $A^{-1}$ are invertible, so both have reduced row echelon form $I$ (d).

## Rubric Notes

Moodle review: Question 19, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): SPL $A^T x = 0$ mempunyai solusi tidak trivial