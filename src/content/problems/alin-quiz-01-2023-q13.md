---
id: "alin-quiz-01-2023-q13"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 13
question_label: "13"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$A$ atau $B$ tidak mempunyai inverse'
  - key: 'b'
    text: '$A$ atau $B$ matriks nol'
  - key: 'c'
    text: '$A$ dan $B$ matriks nol'
  - key: 'd'
    text: '$A$ dan $B$ tidak mempunyai inverse'
correct_choice: 'a'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 12)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 12)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Diketahui bahwa $A$ dan $B$ matriks persegi dan $AB = O$ matriks nol, maka dapat disimpulkan bahwa

a. $A$ atau $B$ tidak mempunyai inverse

b. $A$ atau $B$ matriks nol

c. $A$ dan $B$ matriks nol

d. $A$ dan $B$ tidak mempunyai inverse

## Hint

If both factors were invertible, multiply $AB = O$ by an inverse.

## Solution

Suppose both $A$ and $B$ were invertible. Then multiplying $AB = O$ on the left by $A^{-1}$ gives $B = O$, contradicting invertibility of $B$. So at least one of $A$, $B$ is singular: a is true.

The stronger statements fail. With $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$, $AB = O$ while neither factor is the zero matrix. Taking $A$ invertible and $B = O$ shows that only one factor must be singular.

## Rubric Notes

Moodle review: Question 13, Incorrect, Mark 0.00 out of 1.00 (selected answer: $A$ atau $B$ matriks nol).

Official answer (verbatim): $A$ atau $B$ tidak mempunyai inverse.
