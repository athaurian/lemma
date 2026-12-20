---
id: "alin-quiz-01-2024-q13"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 13
question_label: "13"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$(A + B)^{2} = A^{2} + B^{2} + 2AB$"
  - key: "b"
    text: "$AB = BA$ maka $A$ dan $B$ persegi"
  - key: "c"
    text: "$AB$ terdefinisi maka $BA$ terdefinisi"
  - key: "d"
    text: "$AB = O$ maka $A = O$ atau $B = O$"
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 10)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 10)"
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini sifat perkalian matriks adalah

## Hint

For $AB$ and $BA$ to be equal they must have the same shape.

## Solution

Option b is a genuine property: if $A$ is $m \times n$ and $B$ is $p \times q$, then $AB$ needs $n = p$ and has shape $m \times q$, while $BA$ needs $q = m$ and has shape $p \times n$. The equality $AB = BA$ forces $m = q$ and $p = n$, so $A$ is $m \times n$ and $B$ is $n \times m$ with $m = n$: both are square.

The others fail in general:

- a. $(A + B)^{2} = A^{2} + AB + BA + B^{2} \neq A^{2} + B^{2} + 2AB$ unless $AB = BA$.
- c. $AB$ may be defined while $BA$ is not (for example $A$ is $2 \times 3$, $B$ is $3 \times 4$).
- d. $AB = O$ does not force $A = O$ or $B = O$ (for example $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$).

The correct choice is b.

## Rubric Notes

Moodle review: Question 13, Correct (1.00/1.00). Accepted answer: $AB = BA$ maka $A$ dan $B$ persegi.
