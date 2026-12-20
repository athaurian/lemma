---
id: 'alin-quiz-03-undated-q01'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 1
question_label: '1'
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
difficulty: 1
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: 'False'
verification: "self-derived"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 1)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Di $R^n$, jika $u = kv$ maka berlaku $\|u + v\| = \|u\| + \|v\|$.

## Hint

Substitute $u = kv$ and compare both sides as functions of $k$. A negative $k$ breaks the identity.

## Solution

With $u = kv$ we get $u + v = (k+1)v$, so $\|u+v\| = |k+1|\,\|v\|$, while $\|u\| + \|v\| = (|k|+1)\|v\|$. The two sides differ whenever $k < 0$: for $k = -1$ we have $u = -v$, hence $\|u+v\| = 0$ but $\|u\| + \|v\| = 2\|v\| \neq 0$ when $v \neq 0$. The identity holds only for $k \ge 0$, so the statement is not true in general.
