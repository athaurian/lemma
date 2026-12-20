---
id: "alin-quiz-03-2024-q07"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 7
question_label: "7"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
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

Jika kolom-kolom $A$ bebas linear, maka persamaan normal dari SPL $A\mathbf{x} = \mathbf{b}$ mempunyai solusi tunggal.

Select one:

True

False

## Hint

The normal equation is $A^T A\mathbf{x} = A^T\mathbf{b}$. When is $A^T A$ invertible?

## Solution

The normal equation is $A^T A\mathbf{x} = A^T\mathbf{b}$. If the columns of $A$ are linearly independent, then $A\mathbf{x} = \mathbf{0}$ has only $\mathbf{x} = \mathbf{0}$, because $A^T A\mathbf{x} = \mathbf{0}$ implies $\mathbf{x}^T A^T A\mathbf{x} = |A\mathbf{x}|^2 = 0$, hence $A\mathbf{x} = \mathbf{0}$. So $A^T A$ is invertible and

$$\mathbf{x} = (A^T A)^{-1} A^T\mathbf{b}$$

is the unique solution. The statement is True.

## Rubric Notes

Official answer (verbatim): True.