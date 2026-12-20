---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 1
question_label: "1"
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "sejajar dengan setiap vektor pada bidang"
  - key: "b"
    text: "sejajar dengan dirinya sendiri"
  - key: "c"
    text: "orthogonal dengan setiap vektor pada bidang"
  - key: "d"
    text: "orthogonal dengan dirinya sendiri"
  - key: "e"
    text: "Jawaban A, B, C, D benar semua"
correct_choice: "e"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 4-5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck is the PEMBAHASAN (answer discussion) of Fun Quiz 2 and the official answers are embedded in the source."
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

Berikut ini sifat vektor nol pada bidang

a. sejajar dengan setiap vektor pada bidang

b. sejajar dengan dirinya sendiri

c. orthogonal dengan setiap vektor pada bidang

d. orthogonal dengan dirinya sendiri

e. Jawaban A, B, C, D benar semua

## Hint

Recall that the dot product of the zero vector with any vector is zero, and that the angle between two vectors tells whether they are parallel or orthogonal.

## Solution

Write $\mathbf{a} = (0,0)$ and $\mathbf{b} = (b_1, b_2)$. With the component formula,

$$\mathbf{a} \cdot \mathbf{b} = a_1 b_1 + a_2 b_2 = 0 \cdot b_1 + 0 \cdot b_2 = 0.$$

The source proof also uses the angle formula $\mathbf{a} \cdot \mathbf{b} = \lVert \mathbf{a} \rVert \lVert \mathbf{b} \rVert \cos \alpha$. Two vectors are parallel when $\alpha = 0^\circ$ and orthogonal when $\alpha = 90^\circ$, and in both cases the right side equals zero because $\lVert \mathbf{a} \rVert = 0$:

$$0 \cdot \lVert \mathbf{b} \rVert \cdot 1 = 0 \quad \text{and} \quad 0 \cdot \lVert \mathbf{b} \rVert \cdot 0 = 0.$$

The direction of the zero vector is arbitrary. Therefore it counts as parallel to every vector, orthogonal to every vector, and likewise relative to itself. Options a through d are all true, so the answer is e.

## Rubric Notes

Official answer (p. 4): E.

Reason given in the source: "Karena arah vektor nol adalah ke segala arah".

The source proof on p. 5 uses $\mathbf{a} \cdot \mathbf{b} = 0$ jika $\mathbf{a} = \mathbf{0}$ atau $\mathbf{b} = \mathbf{0}$ and $\mathbf{a} \cdot \mathbf{b} = a_1 b_1 + a_2 b_2$.
