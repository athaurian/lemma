---
id: 'alin-quiz-03-undated-q21'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 21
question_label: '21'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Setiap (n+2) vektor pasti bergantung linear'
  - key: 'b'
    text: 'Setiap vektor dapat dinyatakan secara tunggal sebagai kombinasi linear vektor-vektor basis.'
  - key: 'c'
    text: 'Basis adalah himpunan bebas linear maksimal.'
  - key: 'd'
    text: 'Setiap (n-2) vektor pasti bebas linear'
  - key: 'e'
    text: 'Basis adalah himpunan perentang minimal.'
correct_choice: 'd'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 11)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Berikut ini adalah pernyataan tentang basis dari ruang vektor berdimensi $n$ ($n > 3$). Yang SALAH adalah ...

a. Setiap $(n+2)$ vektor pasti bergantung linear

b. Setiap vektor dapat dinyatakan secara tunggal sebagai kombinasi linear vektor-vektor basis.

c. Basis adalah himpunan bebas linear maksimal.

d. Setiap $(n-2)$ vektor pasti bebas linear

e. Basis adalah himpunan perentang minimal.

## Hint

Try to build a dependent collection of $n-2$ vectors, for instance by including the zero vector.

## Solution

a is true: more than $n$ vectors in a space of dimension $n$ are always dependent. b is true: coordinates relative to a basis are unique. c and e are standard characterizations of a basis (maximal independent and minimal spanning). d is false: $n-2$ vectors need not be independent. For example in $R^4$ (here $n=4 > 3$) the two vectors $(1,0,0,0)$ and $(2,0,0,0)$ are dependent, and any set containing the zero vector is dependent.
