---
id: 'alin-uas-pilgan-uas-searchable-q50'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 50
question_label: "50"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'linear-transformations'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Ruang eigen $E_2 = R^2$'
  - key: 'b'
    text: 'Multiplisitas geometri untuk nilai eigen $2$ adalah $1$'
  - key: 'c'
    text: 'Nilai eigen$(T) = 2$'
  - key: 'd'
    text: '$\operatorname{Range}(T) = R^2$'
correct_choice:
  - 'b'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 16)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini merupakan sifat dari operator linear delatasi dengan faktor $2$ di $R^2$, **kecuali**...

## Hint

Dilation sends every vector $\mathbf{v}$ to $2\mathbf{v}$. How many independent eigenvectors does that give?

## Solution

Dilation by factor $2$ is $T(\mathbf{v}) = 2\mathbf{v}$.

- **a** is true: every vector is an eigenvector with eigenvalue $2$, so $E_2 = R^2$.
- **b** is false: since $E_2 = R^2$, the geometric multiplicity is $\dim E_2 = 2$, not $1$.
- **c** is true: the only eigenvalue is $2$.
- **d** is true: $T$ is invertible, so its range is all of $R^2$.

The answer is **b**.
