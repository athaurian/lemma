---
id: 'alin-quiz-03-undated-q07'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 7
question_label: '7'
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
verification: "self-derived"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 4)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout; the marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

$A = \{(a,b,0) \mid a,b \in R\}$ adalah subruang $R^3$ dan $A$ berdimensi 2.

## Hint

Write elements as $a(1,0,0) + b(0,1,0)$ and check closure.

## Solution

$A$ is closed under addition and scalar multiplication because $(a,b,0) + (c,d,0) = (a+c,b+d,0)$ and $k(a,b,0) = (ka,kb,0)$ are again in $A$, and it contains $(0,0,0)$. It equals $\operatorname{span}\{(1,0,0),(0,1,0)\}$, whose two vectors are independent, so $\dim A = 2$.
