---
id: "alin-quiz-npc-pr-3-091017-1-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 5
question_label: "A.5"
points: 5
language: "id"
topics:
  - "vectors-in-plane-and-space"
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
  - "The printed formula is read from the page render: 1/||v|| times the vector v."
---

## Problem

Jawablah dengan Benar/Salah untuk pernyataan-pernyataan berikut ini disertai dengan penjelasan Anda.

5. [5] Vektor satuan yang berlawanan arah dengan $\vec{v}$ adalah $\dfrac{1}{\lVert \vec{v} \rVert} \vec{v}$.

## Hint

Check both requirements of a unit vector: length one and the claimed direction.

## Solution

**SALAH** (for $\vec{v} \neq \vec{0}$). Write $\vec{w} = \dfrac{1}{\lVert \vec{v} \rVert}\vec{v}$. Then $\lVert \vec{w} \rVert = \dfrac{\lVert \vec{v} \rVert}{\lVert \vec{v} \rVert} = 1$, so $\vec{w}$ is indeed a unit vector. However, since $\vec{w}$ is a positive scalar times $\vec{v}$, it points in the *same* direction as $\vec{v}$, not the opposite one.

The unit vector opposite in direction to $\vec{v}$ is

$$-\frac{1}{\lVert \vec{v} \rVert}\vec{v}.$$

Hence the stated formula is wrong (and it is also undefined when $\vec{v} = \vec{0}$).
