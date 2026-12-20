---
id: 'alin-uas-pilgan-uas-searchable-q26'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 26
question_label: "26"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Nilai eigen bisa bernilai pecahan'
  - key: 'b'
    text: 'Setiap nilai eigen bersesuaian dengan satu vektor eigen'
  - key: 'c'
    text: 'Nilai eigen bisa berupa bilangan kompleks'
  - key: 'd'
    text: '$A$ memiliki paling banyak $n$ nilai eigen berbeda'
correct_choice:
  - 'b'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 8)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini kalimat mengenai nilai eigen $A_{n \times n}$ yang **SALAH** adalah...

## Hint

An eigenvector can be scaled freely, and an eigenspace usually contains many vectors.

## Solution

- **a** is true: eigenvalues are roots of a polynomial and can be fractions, for example $A = (1/2)$.
- **b** is false: if $\mathbf{x}$ is an eigenvector for $\lambda$, then so is every nonzero scalar multiple $c\mathbf{x}$, and the whole eigenspace $E_\lambda$ consists of eigenvectors (plus $\mathbf{0}$). Each eigenvalue corresponds to infinitely many eigenvectors.
- **c** is true: a real matrix can have complex eigenvalues, for example a rotation.
- **d** is true: the characteristic polynomial has degree $n$ and at most $n$ distinct roots.

The answer is **b**.
