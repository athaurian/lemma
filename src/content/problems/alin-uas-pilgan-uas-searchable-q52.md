---
id: 'alin-uas-pilgan-uas-searchable-q52'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 52
question_label: "52"
points: 1
language: "id"
topics:
  - 'linear-transformations'
  - 'matrix-algebra'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$(-T_1) \circ (kT_2) = -k[T_1 \circ T_2]$'
  - key: 'b'
    text: '$(T_1 \circ T_2)(\mathbf{x}) = T_1(T_2(\mathbf{x}))$'
  - key: 'c'
    text: '$[T_1 \circ T_2] = [T_2][T_1]$'
  - key: 'd'
    text: 'jika $T_1$ dan $T_2$ injektif (transformasi satu-satu) maka $\operatorname{Kernel}(T_2 \circ T_1) = \{0\}$'
correct_choice:
  - 'c'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 17)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini yang merupakan sifat komposisi operator linear $T_1$ dan $T_2$ di ruang Euclid, **kecuali**...

## Hint

The matrix of a composition is the product of the matrices in the order the maps are applied.

## Solution

- **a** is true: $(-T_1) \circ (kT_2) = -k\,(T_1 \circ T_2)$ by linearity of each factor.
- **b** is true: it is the definition of composition.
- **c** is false: applying $T_2$ first and then $T_1$ gives the matrix product in the same order, $[T_1 \circ T_2] = [T_1][T_2]$, not $[T_2][T_1]$. The two products differ unless the operators commute.
- **d** is true: if $T_1$ and $T_2$ are injective, then $(T_2 \circ T_1)(\mathbf{x}) = \mathbf{0}$ gives $T_1(\mathbf{x}) = \mathbf{0}$ (injectivity of $T_2$), hence $\mathbf{x} = \mathbf{0}$ (injectivity of $T_1$).

The answer is **c**.
