---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 3
question_label: "3"
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\mathbf{u} \times \mathbf{v} = \mathbf{v} \times \mathbf{u}$'
  - key: "b"
    text: 'Jika $\mathbf{u}$ sejajar dengan $\mathbf{v}$ maka $\mathbf{u} \times \mathbf{v} = \mathbf{0}$'
  - key: "c"
    text: '$(k\mathbf{u}) \times \mathbf{v} = k(\mathbf{u} \times \mathbf{v})$'
  - key: "d"
    text: '$\mathbf{u} \times (\mathbf{v} + \mathbf{w}) = (\mathbf{u} \times \mathbf{v}) + (\mathbf{u} \times \mathbf{w})$'
  - key: "e"
    text: '$\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = (\mathbf{u} \times \mathbf{v}) \cdot \mathbf{w}$'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 7-8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Page 8 has no text layer and was read from a rendered page image."
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

Berikut ini yang bukan sifat dari cross product, adalah...

a. $\mathbf{u} \times \mathbf{v} = \mathbf{v} \times \mathbf{u}$

b. Jika $\mathbf{u}$ sejajar dengan $\mathbf{v}$ maka $\mathbf{u} \times \mathbf{v} = \mathbf{0}$

c. $(k\mathbf{u}) \times \mathbf{v} = k(\mathbf{u} \times \mathbf{v})$

d. $\mathbf{u} \times (\mathbf{v} + \mathbf{w}) = (\mathbf{u} \times \mathbf{v}) + (\mathbf{u} \times \mathbf{w})$

e. $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = (\mathbf{u} \times \mathbf{v}) \cdot \mathbf{w}$

## Hint

Recall the anti-commutativity of the cross product: reversing the order changes the sign.

## Solution

Option a fails, since in general

$$\mathbf{u} \times \mathbf{v} = -(\mathbf{v} \times \mathbf{u}),$$

so the cross product is anti-commutative and not commutative. The source illustrates this with $\mathbf{a} = (5, 0, -3)$ and $\mathbf{b} = (-1, 2, 3)$:

$$\mathbf{a} \times \mathbf{b} = (6, -12, 10), \qquad \mathbf{b} \times \mathbf{a} = (-6, 12, -10).$$

The remaining options are properties: b is true because parallel vectors have sine of the enclosed angle equal to zero, c is scalar homogeneity, d is distributivity, and e is the scalar triple product identity, where both sides equal the determinant of the three vectors.

## Rubric Notes

Official answer (p. 7): a, $\mathbf{u} \times \mathbf{v} = \mathbf{v} \times \mathbf{u}$ (printed in red).

Reason given in the source: "Pada perkalian silang tidak berlaku sifat komutatif sehingga A x B ≠ B x A" and "Pada perkalian silang berlaku sifat anti komutatif yaitu A x B = - B x A".

[Verification Note: the cross products on p. 8 were recomputed with SymPy and match the printed values.]
