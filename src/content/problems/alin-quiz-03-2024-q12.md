---
id: "alin-quiz-03-2024-q12"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 12
question_label: "12"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\text{Rank}(A) - \text{Nulitas}(A) = b$'
  - key: 'b'
    text: '$\text{Nulitas}(A) + \text{Rank}(A) = a$'
  - key: 'c'
    text: '$\text{Rank}(A) - \text{Nulitas}(A) = a$'
  - key: 'd'
    text: '$\text{Nulitas}(A) + \text{Rank}(A) = b$'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Berikut ini hubungan antara nulitas dan rank matriks $A$ berordo $a \times b$

a. $\text{Rank}(A) - \text{Nulitas}(A) = b$

b. $\text{Nulitas}(A) + \text{Rank}(A) = a$

c. $\text{Rank}(A) - \text{Nulitas}(A) = a$

d. $\text{Nulitas}(A) + \text{Rank}(A) = b$

## Hint

The rank-nullity theorem counts columns, not rows.

## Solution

For an $a \times b$ matrix $A$, the rank-nullity theorem states

$$\text{Rank}(A) + \text{Nulitas}(A) = \text{number of columns} = b,$$

because $\text{Coll}(A) \subseteq R^a$ but the null space lives in $R^b$. So option d is correct. Option b replaces $b$ by the number of rows $a$, which is wrong in general (for example a $3 \times 2$ matrix of rank $2$ has nullity $0$, and $2 + 0 \neq 3$).

## Rubric Notes

Official answer (verbatim): $\text{Nulitas}(A) + \text{Rank}(A) = b$.