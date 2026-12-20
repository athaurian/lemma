---
id: 'alin-quiz-03-undated-q58'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 58
question_label: '58'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\{f(x) = ax + 1, a \in R\}$'
  - key: 'b'
    text: '$P^3$'
  - key: 'c'
    text: '$R$'
  - key: 'd'
    text: '$P^7$'
correct_choice: 'a'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 29)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Berikut ini yang bukan termasuk subruang $P^7$ adalah ...

a. $\{f(x) = ax + 1, a \in R\}$

b. $P^3$

c. $R$

d. $P^7$

## Hint

Does the first family contain the zero polynomial?

## Solution

Option a is not a subspace: every polynomial in it satisfies $f(0) = 1$, so the zero polynomial is missing, and $f(x) = x+1$ plus $g(x) = -x+1$ gives $2$, not a polynomial of the form $ax+1$ with... well, $2 = 0 \cdot x + 2$, whose constant term is $2 \neq 1$. The other options are subspaces: $P^3 \subseteq P^7$ (polynomials of degree at most 3 sit inside those of degree at most 7), the constants $R$ form a subspace, and $P^7$ is a subspace of itself.
