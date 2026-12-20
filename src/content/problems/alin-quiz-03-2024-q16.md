---
id: "alin-quiz-03-2024-q16"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 16
question_label: "16"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Operasi baris elementer dapat digunakan untuk menentukan basis ruang kolom suatu matriks.

Select one:

True

False

## Hint

Reduce the matrix, then look at the pivot columns.

## Solution

Reducing $A$ to row echelon form reveals its pivot columns. The pivot columns of $A$ itself (not of the echelon form) form a basis of $\text{Coll}(A)$, because every non-pivot column is a linear combination of the pivot columns with coefficients that row operations preserve. So elementary row operations are exactly the tool used to find a basis of the column space. The statement is True.

## Rubric Notes

Official answer (verbatim): True.