---
id: 'alin-quiz-03-undated-q18'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 18
question_label: '18'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: 'True'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 9)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Himpunan terdiri atas 5 vektor di $P^6$ tidak cukup untuk merentang $P^6$.

## Hint

What is the dimension of the space of polynomials of degree at most 6?

## Solution

$P^6$ denotes the polynomials of degree at most 6, with basis $\{1,x,x^2,\dots,x^6\}$, so $\dim P^6 = 7$. Any spanning set must contain at least 7 vectors (a spanning set contains a basis), so 5 vectors cannot span it. The statement is true.
