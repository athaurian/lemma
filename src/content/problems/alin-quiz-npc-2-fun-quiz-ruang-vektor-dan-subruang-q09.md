---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 9
question_label: "9"
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

Jika $\mathbf{u}$ dan $\mathbf{v}$ adalah vektor yang orthogonal, maka untuk setiap skalar $k$, $m$ tidak nol berlaku $k\mathbf{u}$ ortogonal dengan $m\mathbf{v}$.

## Hint

Expand $(k\mathbf{u}) \cdot (m\mathbf{v})$ using the bilinearity of the dot product.

## Solution

Since $\mathbf{u}$ and $\mathbf{v}$ are orthogonal, $\mathbf{u} \cdot \mathbf{v} = 0$. Using the properties of the dot product,

$$(k\mathbf{u}) \cdot (m\mathbf{v}) = k\,(\mathbf{u} \cdot (m\mathbf{v})) = km\,(\mathbf{u} \cdot \mathbf{v}) = km \cdot 0 = 0.$$

So $k\mathbf{u}$ and $m\mathbf{v}$ are orthogonal for every choice of scalars, and the statement is BENAR. The condition that $k$ and $m$ are nonzero keeps the scaled vectors nonzero when $\mathbf{u}$ and $\mathbf{v}$ are.

## Rubric Notes

Official answer (p. 15): BENAR.

Reason given in the source: "u.v = 0, ku.mv = k(u.mv) = km(u.v) berdasarkan sifat dari dot product, = km (0) = 0, sehingga diperoleh ku ortogonal dengan mv".
