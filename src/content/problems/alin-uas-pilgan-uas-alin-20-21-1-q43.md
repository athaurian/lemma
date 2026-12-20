---
id: "alin-uas-pilgan-uas-alin-20-21-1-q43"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 43
question_label: "43"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$(W^\perp)^\perp = W$'
  - key: "b"
    text: '$V^\perp = \{0\}$'
  - key: "c"
    text: 'Diketahui bahwa $\mathbf{u} \in W$ dan $\mathbf{u} \in W^\perp$, maka $\mathbf{u} = \mathbf{0}$'
  - key: "d"
    text: '$W \cup W^\perp = V$'
correct_choice:
  - "d"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan ruang vektor $V$ dan subruang $W$. Berikut ini pernyataan yang BENAR tentang orthogonal komplemen, **kecuali**...

## Hint

The orthogonal complement is defined with a sum $W \oplus W^\perp = V$, not a union. Test in $R^2$ with the axes.

## Solution

Assume $\dim V < \infty$.

- **a** is true: $V = W \oplus W^\perp$ and $(W^\perp)^\perp = W$.
- **b** is true: if $\mathbf{v} \in V^\perp$ then $\mathbf{v}$ is orthogonal to every vector of $V$, in particular to itself, so $\langle \mathbf{v}, \mathbf{v} \rangle = 0$ and $\mathbf{v} = \mathbf{0}$.
- **c** is true: $\mathbf{u} \in W \cap W^\perp$ implies $\langle \mathbf{u}, \mathbf{u} \rangle = 0$, so $\mathbf{u} = \mathbf{0}$.
- **d** is false in general. In $R^2$ with $W$ the $x$-axis, $W^\perp$ is the $y$-axis and $(1,1)$ belongs to neither, though $W \oplus W^\perp = R^2$ as a direct sum. The union of two subspaces is not even a subspace unless one contains the other.

The answer is **d**.
