---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 2
question_label: "2"
language: "id"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$\mathbf{u} \cdot \mathbf{v} = \mathbf{v} \cdot \mathbf{u}$'
  - key: "b"
    text: '$(k\mathbf{u}) \cdot \mathbf{v} = k(\mathbf{u} \cdot \mathbf{v})$'
  - key: "c"
    text: '$\mathbf{v} \cdot \mathbf{v} = \lVert \mathbf{v} \rVert$'
  - key: "d"
    text: '$\mathbf{u} \cdot (\mathbf{v} + \mathbf{w}) = \mathbf{u} \cdot \mathbf{v} + \mathbf{v} \cdot \mathbf{w}$'
  - key: "e"
    text: '$\mathbf{v} \cdot \mathbf{v} = 0$ jika dan hanya jika $\mathbf{v} = \mathbf{0}$'
correct_choice: "c"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Option d is printed with v.w instead of u.w, so it is false as written. The official answer C is kept and the discrepancy is flagged in the Rubric Notes."
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

Berikut ini yang bukan sifat dari dot product, adalah...

a. $\mathbf{u} \cdot \mathbf{v} = \mathbf{v} \cdot \mathbf{u}$

b. $(k\mathbf{u}) \cdot \mathbf{v} = k(\mathbf{u} \cdot \mathbf{v})$

c. $\mathbf{v} \cdot \mathbf{v} = \lVert \mathbf{v} \rVert$

d. $\mathbf{u} \cdot (\mathbf{v} + \mathbf{w}) = \mathbf{u} \cdot \mathbf{v} + \mathbf{v} \cdot \mathbf{w}$

e. $\mathbf{v} \cdot \mathbf{v} = 0$ jika dan hanya jika $\mathbf{v} = \mathbf{0}$

## Hint

Recall that the dot product of a vector with itself gives the square of its length.

## Solution

For $\mathbf{v} = (v_1, v_2)$,

$$\mathbf{v} \cdot \mathbf{v} = v_1^2 + v_2^2 = \lVert \mathbf{v} \rVert^2,$$

so option c, $\mathbf{v} \cdot \mathbf{v} = \lVert \mathbf{v} \rVert$, is not a valid property. For example $\mathbf{v} = (3,4)$ gives $\mathbf{v} \cdot \mathbf{v} = 25$ but $\lVert \mathbf{v} \rVert = 5$.

The other options are genuine properties: symmetry (a), homogeneity (b), the distributive law (d, as intended) and positivity (e).

## Rubric Notes

Official answer (p. 6): C, $\mathbf{v} \cdot \mathbf{v} = \lVert \mathbf{v} \rVert$.

[Verification Note: the correct identity is $\mathbf{v} \cdot \mathbf{v} = \lVert \mathbf{v} \rVert^2$, confirmed with SymPy for $\mathbf{v} = (3,4)$ where $\mathbf{v} \cdot \mathbf{v} = 25$ and $\lVert \mathbf{v} \rVert = 5$. Option d is printed as $\mathbf{u} \cdot (\mathbf{v} + \mathbf{w}) = \mathbf{u} \cdot \mathbf{v} + \mathbf{v} \cdot \mathbf{w}$, which is also false as printed. The intended distributive law is $\mathbf{u} \cdot (\mathbf{v} + \mathbf{w}) = \mathbf{u} \cdot \mathbf{v} + \mathbf{u} \cdot \mathbf{w}$, and C is the intended answer.]
