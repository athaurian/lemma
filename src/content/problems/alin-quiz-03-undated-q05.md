---
id: 'alin-quiz-03-undated-q05'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 5
question_label: '5'
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$1/3$'
  - key: 'b'
    text: '$-3/5$'
  - key: 'c'
    text: '$3/5$'
  - key: 'd'
    text: '$-1/3$'
correct_choice: 'b'
verification: 'computed-verified'
verification_script: 'pipeline/verify/alin-quiz-03-undated-q05.py'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 3)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout; the marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Cosinus sudut antara $(-3,0)$ dan $(3,4)$ adalah ...

## Hint

Use $\cos\theta = \dfrac{u \cdot v}{\|u\|\,\|v\|}$.

## Solution

The dot product is $(-3)(3) + (0)(4) = -9$, and the norms are $\sqrt{9} = 3$ and $\sqrt{9+16} = 5$. Hence $\cos\theta = \dfrac{-9}{3 \cdot 5} = -\dfrac{3}{5}$, which is option b. The negative sign reflects the obtuse angle between the vectors.
