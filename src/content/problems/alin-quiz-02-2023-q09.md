---
id: "alin-quiz-02-2023-q09"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 9
question_label: "9"
points: 1
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\det(A^2) > 0$'
  - key: 'b'
    text: '$Ax = 0$ mempunyai solusi trivial saja'
  - key: 'c'
    text: 'Semua jawaban lainnya BENAR'
  - key: 'd'
    text: '$\det(A A^T) > 0$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
  - "Ambiguous item: b is true on its own, but the keyed answer is the all-of-the-above option c."
---

## Problem

$A$ matriks persegi dan sistem persamaan linear $Ax = b$ mempunyai tepat satu penyelesaian, maka dapat disimpulkan

a. $\det(A^2) > 0$

b. $Ax = 0$ mempunyai solusi trivial saja

c. Semua jawaban lainnya BENAR

d. $\det(A A^T) > 0$

## Hint

Exactly one solution for every $b$ means $A$ is invertible. What does that imply for the determinants in a, b and d?

## Solution

A square system $Ax = b$ with exactly one solution means $A$ is invertible, so $\det(A) \neq 0$. Then

- a: $\det(A^2) = \det(A)^2 > 0$,
- b: $Ax = 0$ has only the trivial solution,
- d: $\det(A A^T) = \det(A)^2 > 0$.

So a, b and d all hold, which makes c the keyed answer. (b alone is also a true statement; the item scores only the "all of the above" option.)

## Rubric Notes

Moodle review: Question 9, Incorrect, Mark 0.00 out of 1.00 (selected answer: $Ax = 0$ mempunyai solusi trivial saja).

Official answer (verbatim): Semua jawaban lainnya BENAR