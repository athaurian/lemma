---
id: "alin-quiz-npc-pr-3-091017-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 3
question_label: "A.3"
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
correct_choice: "BENAR"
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

3. [5] Himpunan yang terdiri atas 6 buah vektor di $\mathbb{R}^{5}$ pasti bergantung linier.

## Hint

A set of more vectors than the dimension of the space cannot be independent.

## Solution

**BENAR.** Let $\{v_1, \dots, v_6\} \subset \mathbb{R}^5$ and suppose it were linearly independent. Then these six vectors would span a subspace of dimension $6$. But every subspace of $\mathbb{R}^5$ has dimension at most $5 = \dim \mathbb{R}^5$, a contradiction.

Equivalently, the equation $c_1 v_1 + \dots + c_6 v_6 = 0$ is a homogeneous system of 5 equations in 6 unknowns, and such a system always has a nontrivial solution. Hence the six vectors are always linearly dependent.
