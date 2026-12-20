---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 8
question_label: "8"
language: "id"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

Jika $\mathbf{u} \cdot \mathbf{v} = \mathbf{u} \cdot \mathbf{w}$, maka $\mathbf{v} = \mathbf{w}$

## Hint

Cancellation requires a nonzero vector. Look for a counterexample with $\mathbf{u} = \mathbf{0}$ or with a vector orthogonal to both $\mathbf{v}$ and $\mathbf{w}$.

## Solution

The statement is false. Take $\mathbf{u} = (1,0)$, $\mathbf{v} = (0,1)$ and $\mathbf{w} = (0,2)$. Then

$$\mathbf{u} \cdot \mathbf{v} = 1 \cdot 0 + 0 \cdot 1 = 0 = 1 \cdot 0 + 0 \cdot 2 = \mathbf{u} \cdot \mathbf{w},$$

but $\mathbf{v} \neq \mathbf{w}$. The zero vector works as well: $\mathbf{0} \cdot \mathbf{v} = 0 = \mathbf{0} \cdot \mathbf{w}$ for any $\mathbf{v}$ and $\mathbf{w}$. Hence SALAH.

## Rubric Notes

Official answer (p. 14): SALAH.

Reason given in the source: "Misal u = 0. u.v = (0 x v1) + (0 x v2) = 0. u.w = (0 x w1) + (0 x w2) = 0. u.w = u.v padahal v belum tentu sama dengan w".
