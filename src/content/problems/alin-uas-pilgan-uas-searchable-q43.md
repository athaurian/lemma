---
id: 'alin-uas-pilgan-uas-searchable-q43'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 43
question_label: "43"
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$(W^\perp)^\perp = W$'
  - key: 'b'
    text: '$V^\perp = \{0\}$'
  - key: 'c'
    text: 'Diketahui bahwa $\mathbf{u} \in W$ dan $\mathbf{u} \in W^\perp$, maka $\mathbf{u} = \mathbf{0}$'
  - key: 'd'
    text: '$W \cup W^\perp = V$'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 14)'
rubric_files: []
has_diagram: false
---

## Problem

Diberikan ruang vektor $V$ dan subruang $W$. Berikut ini pernyataan yang BENAR tentang orthogonal komplemen, **kecuali**...

## Hint

$W \cap W^\perp = \{\mathbf{0}\}$ and $V = W \oplus W^\perp$ for direct sums. Check whether a union can equal $V$.

## Solution

For a finite-dimensional inner product space:

- **a** is true: $(W^\perp)^\perp = W$.
- **b** is true: if $\mathbf{v} \in V^\perp$ then $\langle \mathbf{v}, \mathbf{v} \rangle = 0$, so $\mathbf{v} = \mathbf{0}$.
- **c** is true: $\mathbf{u} \in W \cap W^\perp$ gives $\langle \mathbf{u}, \mathbf{u} \rangle = 0$, hence $\mathbf{u} = \mathbf{0}$.
- **d** is false: $W \cup W^\perp$ is not even a subspace in general. In $R^2$ with $W$ the $x$-axis, $W^\perp$ is the $y$-axis and the vector $(1,1)$ lies in neither.

The answer is **d**.
