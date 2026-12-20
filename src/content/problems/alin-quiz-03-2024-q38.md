---
id: "alin-quiz-03-2024-q38"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 38
question_label: "38"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '7'
  - key: 'b'
    text: '4'
  - key: 'c'
    text: '3'
  - key: 'd'
    text: '1'
  - key: 'e'
    text: '0'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 2)"
has_diagram: false
---

## Problem

$B$ berordo $4 \times 7$, maka $\text{Nulitas}(B)$ terbesar yang mungkin adalah

a. 7

b. 4

c. 3

d. 1

e. 0

## Hint

Nullity is the number of columns minus the rank. How small can the rank be?

## Solution

For a $4 \times 7$ matrix $B$, the rank-nullity theorem gives

$$\text{Nulitas}(B) = 7 - \text{Rank}(B).$$

The rank is at least $0$, attained by the zero matrix, so the maximal nullity is $7$. (The rank is at most $4$, so the nullity is at least $3$.) Option a is correct.

## Rubric Notes

Official answer (verbatim): 7.