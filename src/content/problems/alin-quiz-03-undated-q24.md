---
id: 'alin-quiz-03-undated-q24'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 24
question_label: '24'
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
correct_choice: 'True'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 12)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Subhimpunan tidak kosong dari himpunan bebas linier adalah bebas linier.

## Hint

Any linear relation among the smaller set is also a relation among the larger one.

## Solution

Let $S$ be linearly independent and $\emptyset \neq T \subseteq S$. If $c_1 t_1 + \cdots + c_k t_k = 0$ with $t_i \in T$, then the same combination equals zero in $S$ (pad the remaining coefficients with zeros). Since $S$ is independent, all coefficients are zero, so $T$ is independent.
