---
id: "alin-quiz-02-2023-q01"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 1
question_label: "1"
points: 1
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$A^T x = b$ konsisten'
  - key: 'b'
    text: 'Matriks $A$ merupakan hasil kali 2 buah matriks elementer.'
  - key: 'c'
    text: 'Jika $BA = BC$, maka $A = C$'
  - key: 'd'
    text: 'Bentuk eselon baris dari $A$ mempunyai baris nol'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Diberikan matriks $A$ dengan $\det(A) = 2$, dapat disimpulkan

a. $A^T x = b$ konsisten

b. Matriks $A$ merupakan hasil kali 2 buah matriks elementer.

c. Jika $BA = BC$, maka $A = C$

d. Bentuk eselon baris dari $A$ mempunyai baris nol

## Hint

A nonzero determinant makes $A$ invertible, and invertibility transfers to $A^T$. What does that say about solving $A^T x = b$?

## Solution

Since $\det(A) = 2 \neq 0$, $A$ is invertible and so is $A^T$. Hence $A^T x = b$ has the unique solution $x = (A^T)^{-1} b$ for every $b$, so it is consistent: option a.

The other options do not follow in general. An invertible matrix is a product of elementary matrices, but not necessarily of exactly two of them (option b). From $BA = BC$ we only get $B(A - C) = 0$, which does not force $A = C$ when $B$ is singular, for example $B = 0$ (option c). Since $A$ is invertible, its reduced row echelon form is $I$, so no row echelon form of $A$ has a zero row (option d).

## Rubric Notes

Moodle review: Question 1, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $A^T x = b$ konsisten