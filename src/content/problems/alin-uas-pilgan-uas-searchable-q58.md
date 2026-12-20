---
id: 'alin-uas-pilgan-uas-searchable-q58'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 58
question_label: "58"
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
  - 'vector-spaces'
difficulty: 1
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice:
  - 'True'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 19)'
rubric_files: []
has_diagram: false
---

## Problem

Diketahui bahwa $S$ himpunan orthogonal di ruang hasil kali dalam $V$, dan $S$ tidak memuat vektor nol, maka $S$ bebas linear.

## Hint

Take a finite linear combination equal to zero and pair it with each vector of $S$.

## Solution

Suppose $\sum_{i=1}^m c_i \mathbf{s}_i = \mathbf{0}$ with $\mathbf{s}_i \in S$ and distinct indices. Taking the inner product with $\mathbf{s}_j$,

$$0 = \Big\langle \mathbf{s}_j, \sum_i c_i \mathbf{s}_i \Big\rangle = c_j \langle \mathbf{s}_j, \mathbf{s}_j \rangle = c_j |\mathbf{s}_j|^2.$$

Since $\mathbf{s}_j \neq \mathbf{0}$, $|\mathbf{s}_j|^2 \neq 0$, so $c_j = 0$ for each $j$. The set $S$ is linearly independent. The statement is **True**.
