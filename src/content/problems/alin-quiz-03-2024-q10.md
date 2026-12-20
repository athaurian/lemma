---
id: "alin-quiz-03-2024-q10"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 10
question_label: "10"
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
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Berikut ini adalah fungsi hasil kali dalam di $R^4$: $\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_2 + 3a_2b_1 + a_3b_3 + a_4b_4$ untuk setiap $\mathbf{a} = (a_1, a_2, a_3, a_4)$ dan $\mathbf{b} = (b_1, b_2, b_3, b_4)$ vektor-vektor di $R^4$.

Select one:

True

False

## Hint

Check symmetry first: swap $\mathbf{a}$ and $\mathbf{b}$. Then test positive definiteness with $\mathbf{a} = (1, -1, 0, 0)$.

## Solution

An inner product must be symmetric, $\langle \mathbf{a}, \mathbf{b} \rangle = \langle \mathbf{b}, \mathbf{a} \rangle$. Take $\mathbf{a} = (1,0,0,0)$ and $\mathbf{b} = (0,1,0,0)$: $\langle \mathbf{a}, \mathbf{b} \rangle = 2$ but $\langle \mathbf{b}, \mathbf{a} \rangle = 3$. It also fails positivity: $\langle (1,-1,0,0), (1,-1,0,0) \rangle = 2 - 3 = -5 < 0$. The statement is False.

## Rubric Notes

Official answer (verbatim): False.