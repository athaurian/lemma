---
id: 'alin-uas-pilgan-uas-searchable-q23'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 23
question_label: "23"
points: 1
language: "id"
topics:
  - 'vectors-in-plane-and-space'
  - 'inner-product-spaces'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$(1/\sqrt{2}, 1/\sqrt{2})$'
  - key: 'b'
    text: '$(\sqrt{2}, 1/\sqrt{2})$'
  - key: 'c'
    text: '$(1,0)$'
  - key: 'd'
    text: '$(-1,-1)$'
correct_choice:
  - 'a'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 7)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini vektor satuan yang ortogonal dengan $(-1, 1)$ adalah...

## Hint

A unit vector has length $1$ and must have zero dot product with $(-1,1)$.

## Solution

For $\mathbf{u} = (x,y)$ we need $\mathbf{u} \cdot (-1,1) = -x + y = 0$, so $y = x$, and $|\mathbf{u}| = \sqrt{2x^2} = 1$, so $x = \pm 1/\sqrt{2}$.

- **a** $(1/\sqrt{2}, 1/\sqrt{2})$: length $1$ and dot product $-1/\sqrt{2} + 1/\sqrt{2} = 0$.
- **b** is not a unit vector.
- **c** has dot product $-1$.
- **d** has dot product $1 - 1 = 0$ but is not a unit vector, since $|(-1,-1)| = \sqrt{2}$.

The answer is **a**.
