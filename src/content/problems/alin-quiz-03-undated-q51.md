---
id: 'alin-quiz-03-undated-q51'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 51
question_label: '51'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\{1, x, x^2, x^3\}$'
  - key: 'b'
    text: '$\{100x, 2x - x^2, 3x^2, 4x^3 + 5x^2\}$'
  - key: 'c'
    text: '$\{100, 2x + 1, 3x^2, 4x^3\}$'
  - key: 'd'
    text: '$\{100x, 2x + 1, 3x^2, 4x^3, 0\}$'
correct_choice: 'b'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 26)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Himpunan berikut ini merentang $P^3$, kecuali ...

a. $\{1, x, x^2, x^3\}$

b. $\{100x, 2x - x^2, 3x^2, 4x^3 + 5x^2\}$

c. $\{100, 2x + 1, 3x^2, 4x^3\}$

d. $\{100x, 2x + 1, 3x^2, 4x^3, 0\}$

## Hint

Which set can never produce a nonzero constant polynomial?

## Solution

Every polynomial in b has zero constant term, so any linear combination of b has zero constant term and the constant polynomial $1$ cannot be obtained. Hence b does not span $P^3$. Set a is the standard basis. Set c is a basis because, in the basis $\{1,x,x^2,x^3\}$, its coordinate matrix is triangular with nonzero diagonal entries $100, 2, 3, 4$. Set d spans because it contains $2x+1$ and $100x$, whose combination $(2x+1) - \tfrac{2}{100}(100x) = 1$ produces $1$, together with $x$ (from $100x$), $x^2$ and $x^3$.
