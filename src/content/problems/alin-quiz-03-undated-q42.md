---
id: 'alin-quiz-03-undated-q42'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 42
question_label: '42'
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$u \cdot (v + w) = u \cdot v + u \cdot w$'
  - key: 'b'
    text: '$(ku) \cdot v = k(u \cdot v)$'
  - key: 'c'
    text: '$v \cdot v = \|v\|\,\|v\|$'
  - key: 'd'
    text: '$(u \cdot v) \cdot w = u \cdot (v \cdot w)$'
  - key: 'e'
    text: '$u \cdot v = v \cdot u$'
correct_choice: 'd'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 21)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Pernyataan tentang perkalian titik di $R^n$ berikut ini benar, KECUALI ...

a. $u \cdot (v + w) = u \cdot v + u \cdot w$

b. $(ku) \cdot v = k(u \cdot v)$

c. $v \cdot v = \|v\|\,\|v\|$

d. $(u \cdot v) \cdot w = u \cdot (v \cdot w)$

e. $u \cdot v = v \cdot u$

## Hint

Remember that a dot product of two vectors is a scalar. What would $(u \cdot v) \cdot w$ mean?

## Solution

a, b, c and e are the standard properties (for c, $v \cdot v = \|v\|^2 = \|v\|\,\|v\|$). Option d fails because $u \cdot v$ is a scalar: $(u \cdot v) \cdot w$ is the scalar $u \cdot v$ times $w$, a vector, while $u \cdot (v \cdot w)$ is a multiple of $u$. For $u = (1,0)$, $v = (1,0)$, $w = (0,1)$ the left side is $1 \cdot (0,1) = (0,1)$ and the right side is $0 \cdot (1,0) = (0,0)$.
