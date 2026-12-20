---
id: "alin-quiz-02-2024-q48"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 48
question_label: "48"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$Ax = b$ konsisten dengan solusi tunggal'
  - key: 'b'
    text: 'Jika $AB = CB$, maka $A = C$'
  - key: 'c'
    text: 'Bentuk eselon baris dari $A$ mempunyai baris nol'
  - key: 'd'
    text: '$A$ matriks elementer'
  - key: 'e'
    text: 'Tidak ada jawaban BENAR'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
---
## Problem

Diberikan matriks $A$ dengan $\det(A) = 5$, dapat disimpulkan

a. $Ax = b$ konsisten dengan solusi tunggal

b. Jika $AB = CB$, maka $A = C$

c. Bentuk eselon baris dari $A$ mempunyai baris nol

d. $A$ matriks elementer

e. Tidak ada jawaban BENAR

## Hint

A nonzero determinant makes $A$ invertible.

## Solution

$\det(A) = 5 \neq 0$, so $A$ is invertible and $Ax = b$ has the unique solution $x = A^{-1}b$ for every $b$ (a).

The others fail. In b, $AB = CB$ gives $A = C$ only when $B$ is invertible. In c, an invertible matrix has no zero row in its row echelon form. In d, an invertible matrix is not necessarily elementary (for instance $\operatorname{diag}(2,3)$ is not elementary). Finally e is false because a is correct.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: $Ax = b$ konsisten dengan solusi tunggal.
