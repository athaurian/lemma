---
id: 'alin-quiz-03-undated-q34'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 34
question_label: '34'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 17)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

A himpunan bagian dari B, A bergantung linear, maka B belum tentu bergantung linear.

## Hint

A dependence among vectors of A is also a dependence among vectors of B.

## Solution

False. If $A \subseteq B$ is linearly dependent, there are distinct $a_1,\dots,a_k \in A$ and scalars, not all zero, with $c_1 a_1 + \cdots + c_k a_k = 0$. The same vectors and scalars lie in $B$, so $B$ is dependent as well. The claim "belum tentu" (not necessarily) is therefore wrong.
