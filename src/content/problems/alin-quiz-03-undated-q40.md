---
id: 'alin-quiz-03-undated-q40'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 40
question_label: '40'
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
correct_choice: 'False'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 20)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Untuk $u$, $v$, dan $w$ vektor di $R^n$, jika $u \cdot v = u \cdot w$ maka $v = w$.

## Hint

Rewrite the hypothesis as $u cdot (v-w) = 0$. What if $u$ is the zero vector?

## Solution

False. $u \cdot v = u \cdot w$ is equivalent to $u \cdot (v-w) = 0$, which only says $v-w$ is orthogonal to $u$. For $u = (1,0)$, $v = (0,1)$ and $w = (0,2)$ both dot products equal $0$, yet $v \neq w$. The implication would be true if $u \neq 0$ and the conclusion were "v-w is orthogonal to u", or if one knew $v-w$ has no component orthogonal to $u$.
