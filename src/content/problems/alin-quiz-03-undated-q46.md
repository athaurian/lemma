---
id: 'alin-quiz-03-undated-q46'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 46
question_label: '46'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$P^5$'
  - key: 'b'
    text: '$\{(a,b,c,d,e,f,0,0) \mid a,b,c,d,e,f \in R\}$'
  - key: 'c'
    text: '$D_{[1,6]}$ (himpunan semua fungsi terdiferensial pada selang tertutup $[1,6]$)'
  - key: 'd'
    text: '$R^6$'
correct_choice: 'c'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 23)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Berikut ini adalah ruang vektor berdimensi 6, kecuali ...

a. $P^5$

b. $\{(a,b,c,d,e,f,0,0) \mid a,b,c,d,e,f \in R\}$

c. $D_{[1,6]}$ (himpunan semua fungsi terdiferensial pada selang tertutup $[1,6]$)

d. $R^6$

## Hint

Which of these spaces contains an infinite independent family such as $1, x, x^2, \dots$?

## Solution

$P^5$ has basis $\{1,x,x^2,x^3,x^4,x^5\}$, dimension $6$. The space in b is a subspace of $R^8$ with six free coordinates, dimension $6$. $R^6$ has dimension $6$. But $D_{[1,6]}$ contains the infinitely many independent functions $1, x, x^2, \dots$, so it is infinite-dimensional. Hence c is the exception.
