---
id: 'alin-quiz-03-undated-q14'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 14
question_label: '14'
points: 1
language: "id"
topics:
  - 'vector-spaces'
  - 'determinants'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$H_2 = \{(1,0,1),(0,1,1),(1,1,0)\}$'
  - key: 'b'
    text: '$H_5 = \{i,j,k\}$'
  - key: 'c'
    text: '$H_4 = \{(1,1,2),(1,0,5),(1,2,-1)\}$'
  - key: 'd'
    text: '$H_1 = \{2i,-4j,10k\}$'
  - key: 'e'
    text: '$H_3 = \{(1,0,0),(0,5,1),(1,1,1)\}$'
correct_choice: 'c'
verification: 'computed-verified'
verification_script: 'pipeline/verify/alin-quiz-03-undated-q14.py'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 7)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Himpunan berikut ini yang TIDAK merentang $R^3$ adalah ...

a. $H_2 = \{(1,0,1),(0,1,1),(1,1,0)\}$

b. $H_5 = \{i,j,k\}$

c. $H_4 = \{(1,1,2),(1,0,5),(1,2,-1)\}$

d. $H_1 = \{2i,-4j,10k\}$

e. $H_3 = \{(1,0,0),(0,5,1),(1,1,1)\}$

## Hint

Three vectors in $R^3$ span it exactly when the matrix with those columns is invertible, that is, when its determinant is nonzero.

## Solution

A set of three vectors in $R^3$ spans $R^3$ if and only if it is linearly independent. Computing determinants of the matrices with the vectors as columns gives $\det H_2 = -2$, $\det H_5 = 1$, $\det H_4 = 0$, $\det H_1 = -80$ and $\det H_3 = 4$. Only $H_4$ is singular, so $H_4$ is linearly dependent and does not span $R^3$. Indeed $(1,1,2) + (1,2,-1) = 2(1,0,5)$? Checking: $(1,1,2)+(1,2,-1) = (2,3,1)$, which is not $2(1,0,5)=(2,0,10)$. A cleaner relation: $(1,1,2) - (1,0,5) = (0,1,-3)$ and $(1,2,-1) - (1,0,5) = (0,2,-6) = 2(0,1,-3)$, hence $(1,2,-1) - (1,0,5) = 2((1,1,2) - (1,0,5))$, that is, $2(1,1,2) - (1,2,-1) - (1,0,5) = (0,0,0)$.
