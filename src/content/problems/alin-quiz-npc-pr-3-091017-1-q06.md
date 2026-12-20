---
id: "alin-quiz-npc-pr-3-091017-1-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 6
question_label: "A.6"
points: 5
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

Jawablah dengan Benar/Salah untuk pernyataan-pernyataan berikut ini disertai dengan penjelasan Anda.

6. [5] Ruang vektor yang terdiri dari vektor nol saja memiliki basis yang berupa sebuah himpunan yang berisi vektor nol itu sendiri.

## Hint

A basis must be linearly independent, and any set containing the zero vector is not.

## Solution

**SALAH.** Consider the vector space $V = \{0\}$. The set $\{0\}$ spans $V$, but it is not linearly independent, because $1 \cdot 0 = 0$ with the nonzero coefficient $1$. A basis must be both spanning and linearly independent, so $\{0\}$ is not a basis.

The empty set $\emptyset$ is vacuously linearly independent and spans $V$ (the empty sum is $0$), so $\emptyset$ is a basis of $V$ and $\dim V = 0$. The zero vector space has the basis $\emptyset$, not a basis containing $0$.
