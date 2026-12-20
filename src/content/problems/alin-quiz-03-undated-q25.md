---
id: 'alin-quiz-03-undated-q25'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 25
question_label: '25'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 13)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Salah satu basis dari ruang $\{(a,3a,b) \mid a,b \text{ bilangan riil}\}$ adalah $\{(1,0,0),(0,3,0),(0,0,1)\}$.

## Hint

Rewrite a general element as a combination of two vectors. Does $(1,0,0)$ belong to the space?

## Solution

A general element is $(a,3a,b) = a(1,3,0) + b(0,0,1)$, so the space is 2-dimensional with basis $\{(1,3,0),(0,0,1)\}$. The proposed set has three vectors, hence is dependent in a 2-dimensional space, and moreover $(1,0,0)$ is not even in the space: its second coordinate $0$ would have to equal $3 \cdot 1 = 3$. Hence the statement is false.
