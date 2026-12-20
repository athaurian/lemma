---
id: "alin-quiz-03-2024-q06"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 6
question_label: "6"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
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

Diberikan matriks $A$ yang membentuk SPL homogen terdiri atas $n$ persamaan dan $n$ unknown. $\text{EBT}(A) = I$, maka $\text{Rank}(A) = n$.

Select one:

True

False

## Hint

Count the pivots of the identity matrix.

## Solution

$\text{EBT}(A) = I$ means the reduced row echelon form of the $n \times n$ matrix $A$ is the identity $I_n$. The identity has a leading $1$ in every one of its $n$ columns, so $A$ has $n$ pivots and therefore $\text{Rank}(A) = n$. Equivalently, $A$ is invertible and the homogeneous system has only the trivial solution. The statement is True.

## Rubric Notes

Official answer (verbatim): True.