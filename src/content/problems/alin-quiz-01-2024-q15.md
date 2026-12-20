---
id: "alin-quiz-01-2024-q15"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 15
question_label: "15"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 11)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 11)"
has_diagram: false
has_illegible: false
---

## Problem

$A$ dan $B$ matriks-matriks elementer berordo sama, maka $A - B$ juga elementer.

## Hint

Try a difference of two $2 \times 2$ elementary matrices.

## Solution

A difference of elementary matrices need not be elementary. For instance

$$A = \begin{pmatrix} 1 & 0 \\ 0 & 5 \end{pmatrix}, \quad B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad A - B = \begin{pmatrix} 1 & -1 \\ -1 & 5 \end{pmatrix}.$$

$A$ and $B$ are elementary, but $A - B$ has two nonzero entries in each row, while an elementary matrix differs from $I$ in a single row (or has the rows of $I$ permuted). Hence $A - B$ is not elementary and the statement is False.

## Rubric Notes

Moodle review: Question 15, Correct (1.00/1.00). Accepted answer: False.
