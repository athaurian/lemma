---
id: "alin-quiz-01-2023-q09"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 9
question_label: "9"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$AB = O$ maka $A = O$ atau $B = O$'
  - key: 'b'
    text: 'Jika $AB = BA$ maka $A$ dan $B$ persegi'
  - key: 'c'
    text: '$AB$ terdefinisi maka $BA$ terdefinisi'
  - key: 'd'
    text: '$(A + B)^{2} = A^{2} + B^{2} + 2AB$'
correct_choice: 'b'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 8)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 8)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Berikut ini sifat perkalian matriks adalah

a. $AB = O$ maka $A = O$ atau $B = O$

b. Jika $AB = BA$ maka $A$ dan $B$ persegi

c. $AB$ terdefinisi maka $BA$ terdefinisi

d. $(A + B)^{2} = A^{2} + B^{2} + 2AB$

## Hint

Check the dimensions needed for both products to exist and to be equal.

## Solution

If $AB$ and $BA$ are both defined and equal, then they have the same size. If $A$ is $m \times n$ and $B$ is $n \times m$, then $AB$ is $m \times m$ and $BA$ is $n \times n$, so equality forces $m = n$: both matrices are square. Hence b is a true property.

The others fail:

- a: $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} = O$ with both factors nonzero.
- c: for $A$ of order $2 \times 3$ and $B$ of order $3 \times 4$, $AB$ is defined but $BA$ is not.
- d: in general $(A + B)^{2} = A^{2} + AB + BA + B^{2}$, which equals the printed expression only when $AB = BA$.

## Rubric Notes

Moodle review: Question 9, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Jika $AB = BA$ maka $A$ dan $B$ persegi.
