---
id: 'alin-uas-pilgan-uas-searchable-q22'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 22
question_label: "22"
points: 1
language: "id"
topics:
  - 'linear-transformations'
  - 'determinants'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Refleksi terhadap titik pangkal $(0,0)$'
  - key: 'b'
    text: 'Rotasi sebesar $180^\circ$ berlawanan arah jarum jam'
  - key: 'c'
    text: 'Pencerminan terhadap garis $y = 3x$'
  - key: 'd'
    text: 'Proyeksi pada garis $y = -x$'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 7)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini transformasi linear yang mempunyai determinan sama dengan nol, adalah...

## Hint

A zero determinant means the linear map collapses at least one direction, that is, it is not invertible.

## Solution

Compute the determinants in $R^2$:

- **a** reflection through the origin is $(x,y) \mapsto (-x,-y)$, with matrix $-I$ and $\det = 1$.
- **b** rotation by $180^\circ$ is $-I$ as well, with $\det = 1$.
- **c** a reflection has $\det = -1$ (orientation reversing).
- **d** projection onto a line has rank $1$: its image is that line, so the matrix is singular and $\det = 0$. For $y = -x$ the matrix is $\frac{1}{2}\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$.

The answer is **d**.
