---
id: "alin-quiz-03-2024-q20"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 20
question_label: "20"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle = a_2 b_2 + a_3 b_3$'
  - key: 'b'
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle = a_1 b_1 - 2a_2 b_2 + a_3 b_3$'
  - key: 'c'
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle = a_1 b_2 + a_2 b_1 + 3a_3 b_3$'
  - key: 'd'
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle = a_1 b_1 + 2a_2 b_2 + 3a_3 b_3$'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Diberikan ruang vektor $R^3$ dan sembarang vektor $\mathbf{a} = (a_1, a_2, a_3)$ dan $\mathbf{b} = (b_1, b_2, b_3)$. Fungsi berikut ini yang merupakan hasil kali dalam di $R^3$ adalah

a. $\langle \mathbf{a}, \mathbf{b} \rangle = a_2 b_2 + a_3 b_3$

b. $\langle \mathbf{a}, \mathbf{b} \rangle = a_1 b_1 - 2a_2 b_2 + a_3 b_3$

c. $\langle \mathbf{a}, \mathbf{b} \rangle = a_1 b_2 + a_2 b_1 + 3a_3 b_3$

d. $\langle \mathbf{a}, \mathbf{b} \rangle = a_1 b_1 + 2a_2 b_2 + 3a_3 b_3$

## Hint

Positive definiteness is the fastest filter: find a vector with $\langle \mathbf{v}, \mathbf{v} \rangle \le 0$ for each candidate.

## Solution

Option d is $\mathbf{a}^T D \mathbf{a}$ with $D = \text{diag}(1, 2, 3)$, which is symmetric, bilinear, and positive definite because

$$\langle \mathbf{a}, \mathbf{a} \rangle = a_1^2 + 2a_2^2 + 3a_3^2 \ge 0,$$

with equality only when $\mathbf{a} = \mathbf{0}$. So d is an inner product.

The others fail positivity:

- a: $\langle (1,0,0), (1,0,0) \rangle = 0$ for a nonzero vector.
- b: $\langle (0,1,0), (0,1,0) \rangle = -2 < 0$.
- c: $\langle (1,-1,0), (1,-1,0) \rangle = 2 \cdot 1 \cdot (-1) = -2 < 0$.

## Rubric Notes

Official answer (verbatim): $\langle \mathbf{a}, \mathbf{b} \rangle = a_1 b_1 + 2a_2 b_2 + 3a_3 b_3$.