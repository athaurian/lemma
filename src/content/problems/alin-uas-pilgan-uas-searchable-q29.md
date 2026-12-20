---
id: 'alin-uas-pilgan-uas-searchable-q29'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 29
question_label: "29"
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$S$ merentang $V$'
  - key: 'b'
    text: '$S$ bergantung linier'
  - key: 'c'
    text: '$\operatorname{Span}(S)$ merupakan subruang terkecil yang memuat $S$'
  - key: 'd'
    text: '$S$ merupakan basis'
correct_choice:
  - 'c'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 9)'
rubric_files: []
has_diagram: false
---

## Problem

Diketahui bahwa $S$ himpunan orthogonal di ruang hasil kali dalam $V$, dan $S$ tidak memuat vektor nol, maka...

## Hint

An orthogonal set without the zero vector is linearly independent. Independence alone does not make it a basis.

## Solution

An orthogonal set of nonzero vectors is linearly independent: if $\sum c_i \mathbf{s}_i = \mathbf{0}$, taking the inner product with each $\mathbf{s}_j$ gives $c_j |\mathbf{s}_j|^2 = 0$, so $c_j = 0$.

- **b** is false: $S$ is independent.
- **a** and **d** are not guaranteed: $S$ need not span $V$, for example $S = \{(1,0)\}$ in $R^2$.
- **c** is true: $\operatorname{Span}(S)$ is, by definition, the smallest subspace of $V$ containing $S$.

The answer is **c**.
