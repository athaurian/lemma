---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 16
question_label: "Latihan 1 no. 3"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 57)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan $D^{2\times2}$ himpunan semua matriks diagonal berukuran $2 \times 2$. Didefinisikan jumlahan pada himpunan tersebut seperti jumlahan yang kita kenal. Didefinisikan perkalian skalar $*$ sebagai berikut.

$$k * A = 0$$

untuk sembarang skalar $k$ dan matriks $A \in D^{2\times2}$, $0$ adalah matriks nol. Apakah $(D^{2\times2}, +, *)$ merupakan ruang vektor?

## Hint

Test the axiom $1A = A$ with a nonzero diagonal matrix.

## Solution

No, $(D^{2\times2}, +, *)$ is not a vector space. The scalar identity axiom fails. Take

$$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \in D^{2\times2}.$$

By the definition of $*$, with $k = 1$,

$$1 * A = 0 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} \neq A.$$

So axiom 10 ($1u = u$) fails for every nonzero $A$, and $(D^{2\times2}, +, *)$ is not a vector space.
