---
id: 'alin-quiz-03-undated-q15'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 15
question_label: '15'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 8)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

$\{(a, a-1) \mid a \text{ bilangan real}\}$ adalah subruang $R^2$.

## Hint

Does the set contain the zero vector $(0,0)$?

## Solution

The set is a line not passing through the origin: $(a,a-1)$ with $a=1$ gives $(1,0)$, and no $a$ gives $(0,0)$ since $a-1 = -1 \neq 0$ when $a = 0$. A subspace must contain the zero vector, so this set is not a subspace. It also fails closure: $(1,0) + (3,2) = (4,2)$, but for $a=4$ the set gives $(4,3)$, not $(4,2)$.
