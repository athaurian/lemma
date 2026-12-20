---
id: "alin-uas-pilgan-uas-alin-20-21-1-q18"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 18
question_label: "18"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$D^4$ (Ruang Vektor terdiri atas semua matriks diagonal $4 \times 4$)'
  - key: "b"
    text: 'Semua jawaban lain BENAR'
  - key: "c"
    text: '$M^{2 \times 2}$'
  - key: "d"
    text: '$\{ax^3 + bx^4 + cx^5 + dx^7 \mid a, b, c, d \in R\}$'
correct_choice:
  - "b"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut Ini ruang vektor yang isomorfis dengan $P^3$...

## Hint

Finite-dimensional vector spaces over the same field are isomorphic exactly when they have the same dimension.

## Solution

$P^3$ is the space of polynomials of degree at most $3$, with basis $\{1, x, x^2, x^3\}$, so $\dim P^3 = 4$. Two finite-dimensional vector spaces over $R$ are isomorphic exactly when their dimensions agree.

- **a:** the diagonal $4 \times 4$ matrices have the four diagonal positions as a basis, dimension $4$.
- **c:** $M^{2 \times 2}$ has the four matrices $E_{ij}$, dimension $4$.
- **d:** $\{x^3, x^4, x^5, x^7\}$ is a basis of the span, dimension $4$.

All three are isomorphic to $P^3$, so the correct option is **b** (all other answers are correct).
