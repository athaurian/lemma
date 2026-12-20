---
id: 'alin-quiz-03-undated-q45'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 45
question_label: '45'
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 23)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Untuk setiap vektor $u$ dan $v$ di $R^n$, berlaku $\|u + v\| \le \|u\| + \|v\|$.

## Hint

This is the triangle inequality. Square both sides and use the Cauchy-Schwarz inequality.

## Solution

True. $\|u+v\|^2 = \|u\|^2 + 2u \cdot v + \|v\|^2 \le \|u\|^2 + 2\|u\|\|v\| + \|v\|^2 = (\|u\|+\|v\|)^2$ by Cauchy-Schwarz ($u \cdot v \le \|u\|\|v\|$). Taking square roots gives $\|u+v\| \le \|u\|+\|v\|$.
