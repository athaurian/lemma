---
id: 'alin-quiz-03-undated-q37'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 37
question_label: '37'
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$(-18,2)$'
  - key: 'b'
    text: '$(1,0)$'
  - key: 'c'
    text: '$(0,1)$'
  - key: 'd'
    text: '$(2,-18)$'
  - key: 'e'
    text: '$(1,1)$'
correct_choice: 'a'
verification: 'computed-verified'
verification_script: 'pipeline/verify/alin-quiz-03-undated-q37.py'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 19)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Vektor berikut ini yang orthogonal dengan $(1, 9)$ adalah ...

## Hint

Compute the dot product with $(1,9)$ for each option and look for zero.

## Solution

For $v = (x,y)$ we need $(1,9) \cdot (x,y) = x + 9y = 0$. Among the options only $(-18,2)$ satisfies $-18 + 9 \cdot 2 = 0$. The others give $1$, $9$, $2 - 162 = -160$ and $10$ respectively.
