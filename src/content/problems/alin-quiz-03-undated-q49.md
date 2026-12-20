---
id: 'alin-quiz-03-undated-q49'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 49
question_label: '49'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 25)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Jika $A = \{(1,2)\}$ dan $B = \{(1,2),(2,4)\}$ maka $\operatorname{Span}(A) = \operatorname{Span}(B)$.

## Hint

Notice that $(2,4) = 2(1,2)$.

## Solution

True. $\operatorname{Span}(A) = \{c(1,2) \mid c \in R\}$. Since $(2,4) = 2(1,2)$, every combination $a(1,2) + b(2,4) = (a+2b)(1,2)$ of $B$ also lies in $\operatorname{Span}(A)$, and conversely $A \subseteq B$ gives $\operatorname{Span}(A) \subseteq \operatorname{Span}(B)$. Hence the spans are equal.
