---
id: 'alin-uas-pilgan-uas-searchable-q40'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 40
question_label: "40"
points: 1
language: "id"
topics:
  - 'vector-spaces'
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Kernel suatu operator linear di Ruang Euclid.'
  - key: 'b'
    text: 'Himpunan solusi suatu sistem persamaan linear homogen.'
  - key: 'c'
    text: 'Ruang eigen suatu matriks.'
  - key: 'd'
    text: 'Himpunan semua vektor eigen yang bersesuaian dengan suatu nilai eigen.'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 13)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini ruang vektor yang merupakan Ruang Null suatu matriks, **kecuali**...

## Hint

A null space is a subspace, so it must contain the zero vector and be closed under addition.

## Solution

The null space of a matrix is a subspace.

- **a** the kernel of a linear operator is the null space of its standard matrix.
- **b** the solution set of a homogeneous system is exactly $\operatorname{Null}(A)$.
- **c** the eigenspace $E_\lambda = \operatorname{Null}(A - \lambda I)$ is a null space.
- **d** the set of eigenvectors for $\lambda$ excludes $\mathbf{0}$ and is not closed under addition: $\mathbf{x} + (-\mathbf{x}) = \mathbf{0}$ is not an eigenvector. It is not a subspace.

The answer is **d**.
