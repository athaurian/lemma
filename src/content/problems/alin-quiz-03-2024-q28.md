---
id: "alin-quiz-03-2024-q28"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 28
question_label: "28"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: '$1 + x$'
  - key: 'b'
    text: '$3 + x - 2x^2$'
  - key: 'c'
    text: '$0$ (polinomial $0$)'
  - key: 'd'
    text: '$3x + 2x^2$'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Diberikan ruang hasil kali dalam $P^2$ dengan fungsi hasil kali dalam berikut:

$\langle \mathbf{p}, \mathbf{q} \rangle = p_0 q_0 + 2p_1 q_1 + 3p_2 q_2$

untuk setiap vektor $\mathbf{p} = p(x) = p_0 + p_1 x + p_2 x^2$ dan $\mathbf{q} = q(x) = q_0 + q_1 x + q_2 x^2$ di $P^2$.

Polinomial berikut ini yang TIDAK ortogonal dengan $2 - x + x^2$ adalah..

a. $1 + x$

b. $3 + x - 2x^2$

c. $0$ (polinomial $0$)

d. $3x + 2x^2$

## Hint

Read coefficients as vectors $(p_0, p_1, p_2)$ and compute $\langle \mathbf{p}, \mathbf{q} \rangle = p_0 q_0 + 2p_1 q_1 + 3p_2 q_2$ for $\mathbf{q} = (2, -1, 1)$.

## Solution

Write $2 - x + x^2$ as $(2,-1,1)$ and test each option.

- a. $1 + x = (1,1,0)$: $2 \cdot 1 + 2 \cdot (-1)(1) + 3 \cdot 1 \cdot 0 = 0$, orthogonal.
- b. $3 + x - 2x^2 = (3,1,-2)$: $2 \cdot 3 + 2 \cdot (-1)(1) + 3 \cdot 1 \cdot (-2) = 6 - 2 - 6 = -2 \neq 0$, not orthogonal.
- c. the zero polynomial pairs to $0$ with everything, orthogonal.
- d. $3x + 2x^2 = (0,3,2)$: $0 + 2 \cdot (-1)(3) + 3 \cdot 1 \cdot 2 = -6 + 6 = 0$, orthogonal.

So b is the polynomial that is not orthogonal to $2 - x + x^2$.

## Rubric Notes

Official answer (verbatim): $3 + x - 2x^2$.