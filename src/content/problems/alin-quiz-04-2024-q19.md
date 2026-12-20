---
id: "alin-quiz-04-2024-q19"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 19
question_label: "19"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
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
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 4 (06 Desember 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 4 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Diberikan matriks $A_{n\times n}$ yang dapat didiagonalkan, maka terdapat basis $R^n$ yang terdiri dari vektor-vektor eigen dari $A$.

## Hint

From $A = PDP^{-1}$, look at the columns of $P$.

## Solution

If $A$ is diagonalizable, $A = PDP^{-1}$ with $D$ diagonal and $P$ invertible. The columns of $P$ are linearly independent eigenvectors of $A$, and there are $n$ of them, so they form an eigenvector basis of $\mathbb{R}^n$. True.

## Rubric Notes

The official answer key states: "The correct answer is 'True'." (1.00/1.00 marks).
