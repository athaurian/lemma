---
id: 'alin-quiz-03-undated-q20'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 20
question_label: '20'
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$(3/2, 3/2, 0, 0)$'
  - key: 'b'
    text: '$(1, 0, 3, 0)$'
  - key: 'c'
    text: '$(2, 0, 2, 0)$'
  - key: 'd'
    text: '$(1, 2, 0, 0)$'
correct_choice: 'c'
verification: 'computed-verified'
verification_script: 'pipeline/verify/alin-quiz-03-undated-q20.py'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 10)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Proyeksi orthogonal $(1,2,3,4)$ pada $(1,0,1,0)$ adalah ...

## Hint

Use $\operatorname{proj}_b a = \dfrac{a \cdot b}{b \cdot b}\, b$.

## Solution

$a = (1,2,3,4)$, $b = (1,0,1,0)$. Then $a \cdot b = 1 + 3 = 4$ and $b \cdot b = 1 + 1 = 2$, so the projection is $\dfrac{4}{2}(1,0,1,0) = (2,0,2,0)$, option c.
