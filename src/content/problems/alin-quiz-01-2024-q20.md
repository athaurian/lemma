---
id: "alin-quiz-01-2024-q20"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 20
question_label: "20"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "A dan B tidak mempunyai inverse"
  - key: "b"
    text: "A atau B tidak mempunyai inverse"
  - key: "c"
    text: "A atau B matriks nol"
  - key: "d"
    text: "A dan B matriks nol"
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 15)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 15)"
has_diagram: false
has_illegible: false
---

## Problem

Diketahui bahwa $A$ dan $B$ matriks persegi dan $AB = O$ matriks nol, maka dapat disimpulkan bahwa

## Hint

If both factors were invertible, then $AB$ would be invertible too.

## Solution

If both $A$ and $B$ were invertible, then $AB$ would be invertible, but the zero matrix is not invertible. Hence at least one of $A, B$ is singular, which is option b.

The stronger statements fail:

- a. $A = O$ and $B = I$ give $AB = O$ with $B$ invertible.
- c. $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ are both nonzero with $AB = O$.
- d. The same example disproves it.

The correct choice is b.

## Rubric Notes

Moodle review: Question 20, Correct (1.00/1.00). Accepted answer: A atau B tidak mempunyai inverse.
