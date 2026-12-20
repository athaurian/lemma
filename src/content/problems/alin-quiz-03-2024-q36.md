---
id: "alin-quiz-03-2024-q36"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 36
question_label: "36"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 2)"
has_diagram: false
---

## Problem

Jika kolom-kolom $A$ bebas linear, maka $A^T A$ mempunyai inverse.

Select one:

True

False

## Hint

If $A^T A\mathbf{x} = \mathbf{0}$, multiply on the left by $\mathbf{x}^T$.

## Solution

Suppose $A^T A\mathbf{x} = \mathbf{0}$. Multiplying by $\mathbf{x}^T$ gives

$$\mathbf{x}^T A^T A\mathbf{x} = |A\mathbf{x}|^2 = 0,$$

hence $A\mathbf{x} = \mathbf{0}$. If the columns of $A$ are linearly independent, then $\mathbf{x} = \mathbf{0}$. So $A^T A$ is a square matrix with trivial null space and is invertible. The statement is True.

## Rubric Notes

Official answer (verbatim): True.