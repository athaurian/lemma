---
id: 'alin-quiz-03-undated-q32'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 32
question_label: '32'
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
correct_choice: 'False'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 16)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Jika $S$ adalah himpunan bebas linier dan $v$ adalah vektor diluar $S$, maka $S \cup \{v\}$ pasti merupakan himpunan yang bebas linier.

## Hint

What if $v$ is a linear combination of the vectors already in $S$?

## Solution

False. Take $S = \{(1,0)\}$ in $R^2$, which is independent, and $v = (2,0) \notin S$. Then $v = 2(1,0)$ and $S \cup \{v\}$ is dependent. Independence is preserved only when $v \notin \operatorname{span}(S)$.
