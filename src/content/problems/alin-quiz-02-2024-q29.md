---
id: "alin-quiz-02-2024-q29"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 29
question_label: "29"
points: 1
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: '$(1,1,0)$'
  - key: 'b'
    text: '$(0,0,0)$'
  - key: 'c'
    text: '$(-2,-2,2)$'
  - key: 'd'
    text: '$(-10,-10,0)$'
  - key: 'e'
    text: '$(3,3,0)$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
---
## Problem

Berikut ini vektor di $R^3$ yang sejajar dengan $(1,1,0)$, kecuali...

a. $(1,1,0)$

b. $(0,0,0)$

c. $(-2,-2,2)$

d. $(-10,-10,0)$

e. $(3,3,0)$

## Hint

Two vectors are parallel when one is a scalar multiple of the other, and the zero vector counts as parallel to everything.

## Solution

We have $(1,1,0) = 1u$, $(0,0,0) = 0u$, $(-10,-10,0) = -10u$ and $(3,3,0) = 3u$ with $u = (1,1,0)$. For c, the third coordinate is $2$ while every multiple of $u$ has third coordinate $0$, so $(-2,-2,2)$ is not parallel to $u$. Indeed $(1,1,0) \times (-2,-2,2) = (2,-2,0) \neq 0$.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: $(-2,-2,2)$.

Re-checked with SymPy: the cross product with $(1,1,0)$ is nonzero for c and zero for the others.
