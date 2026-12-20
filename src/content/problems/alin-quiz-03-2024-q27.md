---
id: "alin-quiz-03-2024-q27"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 27
question_label: "27"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$W \cup W^{\perp} = V$'
  - key: 'b'
    text: '$W \cap W^{\perp} = \{\mathbf{0}\}$'
  - key: 'c'
    text: '$(W^{\perp})^{\perp} = W$'
  - key: 'd'
    text: '$V^{\perp} = \{\mathbf{0}\}$'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Diberikan ruang vektor $V$ dan subruang $W$. Berikut ini pernyataan yang TIDAK BENAR tentang orthogonal komplemen adalah

a. $W \cup W^{\perp} = V$

b. $W \cap W^{\perp} = \{\mathbf{0}\}$

c. $(W^{\perp})^{\perp} = W$

d. $V^{\perp} = \{\mathbf{0}\}$

## Hint

Compare union with sum. Which points of the plane are neither on the $x$-axis nor on the $y$-axis?

## Solution

- b is true: $\mathbf{v} \in W \cap W^{\perp}$ gives $\mathbf{v} \cdot \mathbf{v} = 0$, hence $\mathbf{v} = \mathbf{0}$.
- c is true in finite dimension: $W$ and $W^{\perp}$ are complementary orthogonal subspaces, so $(W^{\perp})^{\perp} = W$.
- d is true: $\mathbf{v} \in V^{\perp}$ means $\mathbf{v}$ is orthogonal to itself, so $\mathbf{v} = \mathbf{0}$.
- a is false: the correct statement is $W + W^{\perp} = V$, not the union. In $V = R^2$ with $W$ the $x$-axis, the vector $(1,1)$ belongs neither to $W$ nor to $W^{\perp}$ (the $y$-axis), so the union misses it.

## Rubric Notes

Official answer (verbatim): $W \cup W^{\perp} = V$.