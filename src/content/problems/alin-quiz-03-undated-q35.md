---
id: 'alin-quiz-03-undated-q35'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 35
question_label: '35'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Himpunan semua vektor pada bidang-yz'
  - key: 'b'
    text: 'Himpunan semua vektor pada sumbu-x'
  - key: 'c'
    text: '$R^2$'
  - key: 'd'
    text: 'Himpunan semua vektor pada bidang $x + y + z = 0$'
  - key: 'e'
    text: '$\{0\}$'
correct_choice: 'c'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 18)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Berikut ini yang bukan subruang dari $R^3$ adalah ...

a. Himpunan semua vektor pada bidang-yz

b. Himpunan semua vektor pada sumbu-x

c. $R^2$

d. Himpunan semua vektor pada bidang $x + y + z = 0$

e. $\{0\}$

## Hint

A subspace of $R^3$ must be a subset of $R^3$. What kind of objects live in $R^2$?

## Solution

$R^2 = \{(x,y) \mid x,y \in R\}$ consists of pairs, so it is not even a subset of $R^3 = \{(x,y,z)\}$. The other sets are subspaces: the $yz$-plane and $x$-axis are spans of two and one standard basis vectors, $\{0\}$ is the trivial subspace, and $x+y+z = 0$ is the kernel of a linear form, a plane through the origin. Hence c is not a subspace of $R^3$.
