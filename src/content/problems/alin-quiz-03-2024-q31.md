---
id: "alin-quiz-03-2024-q31"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 31
question_label: "31"
points: 1
language: "id"
topics:
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 2)"
has_diagram: false
---

## Problem

Jika $A$ matriks persegi dan $\text{Coll}(A) = \text{Row}(A)$, maka $A$ memiliki invers.

Select one:

True

False

## Hint

Look for a singular matrix whose column space equals its row space.

## Solution

The equality of column space and row space does not force invertibility. Take

$$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}.$$

Both $\text{Coll}(A)$ and $\text{Row}(A)$ equal the span of $(1,0)$, yet $\det A = 0$, so $A$ has no inverse. The statement is False.

## Rubric Notes

Official answer (verbatim): False.