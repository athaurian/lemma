---
id: 'alin-quiz-03-undated-q11'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 11
question_label: '11'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 6)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

$S = \{(1,0,-2),(0,3,0)\}$ dan $T = \{(2,0,-4),(0,-1,0)\}$ merentang subruang yang sama yaitu $\{(a,b,c) \mid a,b,c \in R\}$

## Hint

Compute both spans explicitly. How many free parameters does each have?

## Solution

$\operatorname{span}(S) = \{a(1,0,-2) + b(0,3,0)\} = \{(a,3b,-2a)\}$, and $\operatorname{span}(T) = \{a(2,0,-4) + b(0,-1,0)\} = \{(2a,-b,-4a)\}$. Both sets equal the plane $\{(x,y,z) : z = -2x\}$, so the two spans are indeed equal. However, that plane is a 2-dimensional subspace, not all of $\{(a,b,c) \mid a,b,c \in R\} = R^3$. The statement is false because of the claimed identification with $R^3$.
