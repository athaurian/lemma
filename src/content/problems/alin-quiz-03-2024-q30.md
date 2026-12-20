---
id: "alin-quiz-03-2024-q30"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 30
question_label: "30"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$|\mathbf{a} + \mathbf{b}|^2 = |\mathbf{a}|^2 + |\mathbf{b}|^2$ jika $\mathbf{a}$ dan $\mathbf{b}$ ortogonal'
  - key: 'b'
    text: '$|-\mathbf{a}| = -|\mathbf{a}|$'
  - key: 'c'
    text: '$|m\mathbf{a} + n\mathbf{b}| = m|\mathbf{a}| + n|\mathbf{b}|$'
  - key: 'd'
    text: '$|\mathbf{a}| = \mathbf{a}$'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 2)"
has_diagram: false
---

## Problem

Berikut ini adalah sifat-sifat panjang vektor di ruang hasil kali dalam

a. $|\mathbf{a} + \mathbf{b}|^2 = |\mathbf{a}|^2 + |\mathbf{b}|^2$ jika $\mathbf{a}$ dan $\mathbf{b}$ ortogonal

b. $|-\mathbf{a}| = -|\mathbf{a}|$

c. $|m\mathbf{a} + n\mathbf{b}| = m|\mathbf{a}| + n|\mathbf{b}|$

d. $|\mathbf{a}| = \mathbf{a}$

## Hint

Expand $|\mathbf{a} + \mathbf{b}|^2$ as an inner product and recall $|-\mathbf{a}| = |-1|\,|\mathbf{a}|$.

## Solution

- a is true: $|\mathbf{a} + \mathbf{b}|^2 = \langle \mathbf{a} + \mathbf{b}, \mathbf{a} + \mathbf{b} \rangle = |\mathbf{a}|^2 + 2\langle \mathbf{a}, \mathbf{b} \rangle + |\mathbf{b}|^2$, and the middle term vanishes when $\mathbf{a}$ and $\mathbf{b}$ are orthogonal (Pythagoras).
- b is false: $|-\mathbf{a}| = |-1|\,|\mathbf{a}| = |\mathbf{a}|$.
- c is false in general, for example $\mathbf{a} = (1,0)$, $\mathbf{b} = (0,1)$, $m = n = 1$ give $\sqrt{2}$ on the left and $2$ on the right.
- d is false: the left side is a scalar, the right side a vector (and $|\mathbf{a}| \ge 0$).

## Rubric Notes

Official answer (verbatim): $|\mathbf{a} + \mathbf{b}|^2 = |\mathbf{a}|^2 + |\mathbf{b}|^2$ jika $\mathbf{a}$ dan $\mathbf{b}$ ortogonal.