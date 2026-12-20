---
id: "alin-quiz-02-2023-q32"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 32
question_label: "32"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '-1'
  - key: 'b'
    text: 'Semua jawaban lainnya benar'
  - key: 'c'
    text: '0'
  - key: 'd'
    text: '1'
correct_choice: ["a", "c", "d", "b"]
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Definisikan $A = \begin{pmatrix} x & -5 & x+2 \\ 0 & x^2 & 0 \\ 0 & 0 & x^2-1 \end{pmatrix}$. Matriks $A$ tidak memiliki invers jika $x$ bernilai

a. -1

b. Semua jawaban lainnya benar

c. 0

d. 1

## Hint

The matrix is upper triangular, so its determinant is the product of the diagonal entries. When is that product zero?

## Solution

$A$ is upper triangular, so

$$\det(A) = x \cdot x^2 \cdot (x^2 - 1) = x^3(x-1)(x+1).$$

$A$ is not invertible exactly when $\det(A) = 0$, i.e. $x = -1$, $x = 0$ or $x = 1$. So options a, c and d are all correct, and therefore b as well.

## Rubric Notes

Moodle review: Question 32, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): -1, 0, 1, Semua jawaban lainnya benar