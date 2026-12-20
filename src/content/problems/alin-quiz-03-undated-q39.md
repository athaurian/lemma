---
id: 'alin-quiz-03-undated-q39'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 39
question_label: '39'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 20)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

$A = \{(1,2),(1,3),(3,2)\}$ merentang $R^2$ tapi $A$ bukan basis dari $R^2$.

## Hint

Check that two of the vectors are independent, and count the vectors against the dimension.

## Solution

True. $(1,2)$ and $(1,3)$ are not scalar multiples, so they are independent and already span $R^2$. Hence $A$ spans $R^2$. But $A$ has three vectors in a 2-dimensional space, so it is dependent: solving $(3,2) = \alpha(1,2) + \beta(1,3)$ gives $\alpha + \beta = 3$ and $2\alpha + 3\beta = 2$, hence $\beta = -4$ and $\alpha = 7$, that is $(3,2) = 7(1,2) - 4(1,3)$. A basis must be independent, so $A$ is not a basis.
