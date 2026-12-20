---
id: 'alin-uas-pilgan-uas-searchable-q18'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 18
question_label: "18"
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$D^4$ (Ruang Vektor terdiri atas semua matriks diagonal $4 \times 4$)'
  - key: 'b'
    text: 'Semua jawaban lain BENAR'
  - key: 'c'
    text: '$M^{2 \times 2}$'
  - key: 'd'
    text: '$\{ax^3 + bx^4 + cx^5 + dx^7 | a, b, c, d \in R\}$'
correct_choice:
  - 'b'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 6)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini ruang vektor yang isomorfis dengan $P^3$...

## Hint

Two finite-dimensional vector spaces are isomorphic exactly when they have the same dimension. Count a basis of each option.

## Solution

$P^3 = \{a_0 + a_1x + a_2x^2 + a_3x^3\}$ has basis $\{1, x, x^2, x^3\}$, so $\dim P^3 = 4$. Two finite-dimensional spaces are isomorphic exactly when their dimensions agree.

- **a** $D^4$, the diagonal $4 \times 4$ matrices, has dimension $4$.
- **c** $M^{2 \times 2}$ has dimension $2 \cdot 2 = 4$.
- **d** $\{ax^3 + bx^4 + cx^5 + dx^7\}$ is spanned by four distinct monomials, so it has dimension $4$.

Every option is isomorphic to $P^3$, so the answer is **b**.
