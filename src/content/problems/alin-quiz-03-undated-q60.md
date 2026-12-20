---
id: 'alin-quiz-03-undated-q60'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 60
question_label: '60'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 30)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Himpunan $S$ terdiri dari $n$ vektor-vektor di $R^n$, maka $\operatorname{span}(S)$ merentang $R^n$.

## Hint

What if all $n$ vectors are the zero vector?

## Solution

False. $n$ vectors need not be independent, so they need not span. For $n = 2$, $S = \{(0,0),(0,0)\}$ has two vectors but $\operatorname{span}(S) = \{(0,0)\} \neq R^2$. The correct statement is that $S$ spans $R^n$ if and only if the $n$ vectors are linearly independent.
