---
id: "alin-quiz-03-2024-q19"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 19
question_label: "19"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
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

Jika $\mathbf{x}$ adalah vektor di ruang $\text{Null}(A^T)$ sekaligus $\text{Coll}(A)$, maka $\mathbf{x} = \mathbf{0}$.

Select one:

True

False

## Hint

Use $(\text{Coll}(A))^{\perp} = \text{Null}(A^T)$ and test $\mathbf{x}$ against itself.

## Solution

Since $\text{Null}(A^T) = (\text{Coll}(A))^{\perp}$, the vector $\mathbf{x}$ lies in $\text{Coll}(A)$ and is orthogonal to every vector of $\text{Coll}(A)$, in particular to itself: $\mathbf{x} \cdot \mathbf{x} = 0$. In an inner product space that forces $\mathbf{x} = \mathbf{0}$. The statement is True.

## Rubric Notes

Official answer (verbatim): True.