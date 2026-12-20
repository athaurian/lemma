---
id: 'alin-quiz-03-undated-q04'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 4
question_label: '4'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Jika $ku = 0$, maka $k = 0$ atau $u = 0$'
  - key: 'b'
    text: '$0u = 0$'
  - key: 'c'
    text: '$(-1)u = -u$'
  - key: 'd'
    text: '$k0 = 0$'
correct_choice: null
verification: "self-derived"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 2)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'All four options are valid vector-space properties, so no option is the intended exception. correct_choice is left null.'
  - 'Options b and d print plain zeros. Under the standard reading they denote the zero vector.'
---

## Problem

Berikut ini yang BUKAN sifat RVU adalah:

Diberikan ruang vektor $V$. Untuk setiap vektor $u$ dan skalar $k$ berlaku:

a. Jika $ku = 0$, maka $k = 0$ atau $u = 0$

b. $0u = 0$

c. $(-1)u = -u$

d. $k0 = 0$

## Hint

Prove each identity from the vector-space axioms and look for one that is not a theorem.

## Solution

All four options are standard theorems of a vector space. a: if $k \neq 0$ then $u = 1u = (k^{-1}k)u = k^{-1}(ku) = k^{-1}0 = 0$. b: $0u = (0+0)u = 0u + 0u$ implies $0u = 0$. c follows from $u + (-1)u = (1-1)u = 0u = 0$ and uniqueness of the inverse. d: $k0 = k(0+0) = k0 + k0$ implies $k0 = 0$. Since no option is false, the item has no valid answer and is left ungraded.
