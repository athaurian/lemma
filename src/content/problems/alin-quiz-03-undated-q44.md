---
id: 'alin-quiz-03-undated-q44'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 44
question_label: '44'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 22)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
  - 'The statement also holds when the intersection is empty, since the empty set is linearly independent.'
---

## Problem

Irisan tidak kosong dua himpunan yang bebas linier adalah bebas linier.

## Hint

The intersection is a subset of each of the two sets. Use the subset property of independent sets.

## Solution

True. Let $S$ and $T$ be linearly independent and $S \cap T \neq \emptyset$. Since $S \cap T \subseteq S$ and any subset of an independent set is independent (a relation inside the intersection is a relation inside $S$), the intersection is linearly independent. Nonzero intersection is not even needed: the empty set is independent too.
