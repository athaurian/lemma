---
id: 'alin-quiz-03-undated-q12'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 12
question_label: '12'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$a + (b + c) = (a + b) + c$'
  - key: 'b'
    text: '$k(la) = (kl)a$'
  - key: 'c'
    text: '$a + (-a) = 0$'
  - key: 'd'
    text: '$a + b = b + a$'
  - key: 'e'
    text: '$(k + l)(a + b) = ka + lb$'
correct_choice: 'e'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 6)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Pernyataan di bawah merupakan sifat aritmetika vektor-vektor pada bidang dan ruang, KECUALI ...

a. $a + (b + c) = (a + b) + c$

b. $k(la) = (kl)a$

c. $a + (-a) = 0$

d. $a + b = b + a$

e. $(k + l)(a + b) = ka + lb$

## Hint

Expand the left-hand side of the last option and compare it with the right-hand side.

## Solution

Options a-d are the associative, scalar-associative, inverse and commutative laws. For e, distributivity gives $(k+l)(a+b) = (k+l)a + (k+l)b = ka + la + kb + lb$, which differs from $ka + lb$ unless $la + kb = 0$. For example with $k=l=1$, $a=(1,0)$ and $b=(0,1)$ the left side is $2(1,1) = (2,2)$ while the right side is $(1,1)$. Hence e is not a valid arithmetic property.
