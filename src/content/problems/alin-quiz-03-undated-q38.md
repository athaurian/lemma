---
id: 'alin-quiz-03-undated-q38'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 38
question_label: '38'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 19)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

$S$ merentang ruang vektor $V$ dan $S$ bergantung linear, maka $S$ memuat basis dari $V$.

## Hint

From a spanning set, remove vectors one at a time while it still spans.

## Solution

True. Since $S$ spans $V$ and is dependent, some vector of $S$ is a linear combination of the others, so it can be removed without shrinking the span. Repeat until the remaining subset is independent and still spans $V$. That subset is a basis of $V$ contained in $S$. (If $S$ is infinite, the same argument uses a maximal independent subset, via Zorn's lemma.)
