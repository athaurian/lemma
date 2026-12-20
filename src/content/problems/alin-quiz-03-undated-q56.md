---
id: 'alin-quiz-03-undated-q56'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 56
question_label: '56'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 1
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: 'False'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 28)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Dimensi dari $\operatorname{Span}(\{1, x, 2x, x^6\})$ adalah 4.

## Hint

$2x$ is a multiple of $x$.

## Solution

False. $2x$ is redundant, so $\operatorname{Span}(\{1,x,2x,x^6\}) = \operatorname{Span}(\{1,x,x^6\})$. The three remaining vectors are independent (they have different degrees), so the dimension is $3$, not $4$.
