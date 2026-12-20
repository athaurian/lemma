---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 10
question_label: "10"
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
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 16-17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

Untuk setiap $\mathbf{u}$ dan $\mathbf{v}$, berlaku $\lVert \mathbf{u} + \mathbf{v} \rVert = \lVert \mathbf{u} \rVert + \lVert \mathbf{v} \rVert$

## Hint

Test opposite vectors and compare with the triangle inequality.

## Solution

The statement fails for $\mathbf{u} = (3,4)$ and $\mathbf{v} = (-3,-4)$:

$$\lVert \mathbf{u} + \mathbf{v} \rVert = \lVert (0,0) \rVert = 0, \qquad \lVert \mathbf{u} \rVert + \lVert \mathbf{v} \rVert = 5 + 5 = 10.$$

The valid statement is the triangle inequality $\lVert \mathbf{u} + \mathbf{v} \rVert \le \lVert \mathbf{u} \rVert + \lVert \mathbf{v} \rVert$, with equality only when $\mathbf{u}$ and $\mathbf{v}$ point in the same direction. The source recalls the norm formula $\lVert \mathbf{v} \rVert = \sqrt{v_1^2 + v_2^2}$. Hence SALAH.

## Rubric Notes

Official answer (p. 16): SALAH.

Reason given in the source: "Andai v = -u, maka || u + v || = 0, sedangkan ||v|| = ||u||. Maka, || u + v || tidak sama dengan ||u|| + ||v|| → 0 tidak sama dengan 2 ||u|| ketika u bukan vektor nol."
