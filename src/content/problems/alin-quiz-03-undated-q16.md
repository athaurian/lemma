---
id: 'alin-quiz-03-undated-q16'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 16
question_label: '16'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 8)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

$S$ merentang ruang vektor $V$ dan $x$ elemen di $V$, maka $S \cup \{x\}$ merentang $V$.

## Hint

Adding vectors to a spanning set cannot shrink its span.

## Solution

Since $S$ spans $V$, every $v \in V$ is a linear combination of vectors of $S$. The same combination is available in $S \cup \{x\}$, which contains $S$ as a subset. Hence $\operatorname{span}(S \cup \{x\}) = \operatorname{span}(S) = V$ and the enlarged set still spans $V$.
