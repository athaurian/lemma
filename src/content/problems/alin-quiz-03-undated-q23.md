---
id: 'alin-quiz-03-undated-q23'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 23
question_label: '23'
points: 1
language: "id"
topics:
  - 'vector-spaces'
  - 'determinants'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\{(1, 1, 0), (1, 1, 1), (2, 0, 0)\}$'
  - key: 'b'
    text: '$\{(1, 2, 1), (2, 0, 2), (0, 3, 0)\}$'
  - key: 'c'
    text: '$\{(1, 2, 0), (0, 1, 0), (0, 0, 1)\}$'
  - key: 'd'
    text: '$\{(2, 0, 0), (0, 3, 0), (0, 0, 3)\}$'
correct_choice: 'b'
verification: 'computed-verified'
verification_script: 'pipeline/verify/alin-quiz-03-undated-q23.py'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 12)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Berikut ini adalah basis dari $R^3$ KECUALI

a. $\{(1, 1, 0), (1, 1, 1), (2, 0, 0)\}$

b. $\{(1, 2, 1), (2, 0, 2), (0, 3, 0)\}$

c. $\{(1, 2, 0), (0, 1, 0), (0, 0, 1)\}$

d. $\{(2, 0, 0), (0, 3, 0), (0, 0, 3)\}$

## Hint

Three vectors in $R^3$ form a basis exactly when their determinant is nonzero.

## Solution

Compute the determinants of the matrices with the listed vectors as columns: a gives $2$, b gives $0$, c gives $1$ and d gives $18$. Only the set in b is linearly dependent, so b is not a basis (indeed $(1,2,1) + (0,3,0) = (1,5,1)$ and $(2,0,2) = 2(1,0,1)$ show the dependence: $(1,2,1) - (1,0,1) = (0,2,0)$ is a multiple of $(0,3,0)$). The other three sets are bases.
