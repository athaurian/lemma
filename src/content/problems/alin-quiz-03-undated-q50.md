---
id: 'alin-quiz-03-undated-q50'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 50
question_label: '50'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 3
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$R = \{\sin x, \cos x, x^2 + 5\}$'
  - key: 'b'
    text: '$P = \{1, 2x + 1, 10x + 7\}$'
  - key: 'c'
    text: '$T = \{1, x^2, 3x^3, 0\}$'
  - key: 'd'
    text: '$S = \{1, x^2, x^3, 2x^3 - x^2\}$'
  - key: 'e'
    text: '$Q = \{\sin^2 x, \cos^2 x, 10\}$'
correct_choice: 'a'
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

Himpunan berikut ini yang bebas linier di himpunan semua fungsi kontinu di $[0,1]$, $C_{[0,1]}$ adalah ...

a. $R = \{\sin x, \cos x, x^2 + 5\}$

b. $P = \{1, 2x + 1, 10x + 7\}$

c. $T = \{1, x^2, 3x^3, 0\}$

d. $S = \{1, x^2, x^3, 2x^3 - x^2\}$

e. $Q = \{\sin^2 x, \cos^2 x, 10\}$

## Hint

Spot exact linear relations in b-e. For a, suppose $a \sin x + b \cos x + c(x^2+5) = 0$ and differentiate twice.

## Solution

b is dependent: $10x + 7 = 5(2x + 1) + 2$. c contains the zero function. d is dependent: $2x^3 - x^2 = 2(x^3) - (x^2)$. e is dependent: $\sin^2 x + \cos^2 x = 1 = \tfrac{1}{10} \cdot 10$. For a, suppose $a \sin x + b \cos x + c(x^2 + 5) = 0$ on $[0,1]$. Differentiating twice gives $-a \sin x - b \cos x + 2c = 0$. Adding the two equations gives $2c + c(x^2 + 5) = c(x^2 + 7) = 0$, so $c = 0$. Then $a \sin x + b \cos x = 0$: at $x = 0$ we get $b = 0$, and for $x = 1$, $a \sin 1 = 0$ gives $a = 0$ since $\sin 1 \neq 0$. Hence a is independent.
