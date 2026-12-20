---
id: "alin-uas-pilgan-uas-alin-20-21-1-q29"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 29
question_label: "29"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$S$ merentang $V$'
  - key: "b"
    text: '$S$ bergantung linier'
  - key: "c"
    text: '$\operatorname{Span}(S)$ merupakan subruang terkecil yang memuat $S$'
  - key: "d"
    text: '$S$ merupakan basis'
correct_choice:
  - "c"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui bahwa $S$ himpunan orthogonal di ruang hasil kali dalam $V$, dan $S$ tidak memuat vektor nol, maka...

## Hint

An orthogonal set of nonzero vectors is linearly independent. Spanning is a separate question.

## Solution

An orthogonal set of nonzero vectors is linearly independent: if $\sum c_i \mathbf{s}_i = \mathbf{0}$, taking the inner product with $\mathbf{s}_j$ gives $c_j \|\mathbf{s}_j\|^2 = 0$, so $c_j = 0$.

- **a** is not guaranteed: $\{(1,0)\}$ is orthogonal in $R^2$ but does not span $R^2$.
- **b** is false: the set is linearly independent.
- **d** is not guaranteed: a basis must also span $V$, which an arbitrary orthogonal set need not do.
- **c** is always true: by definition, the span of $S$ is the smallest subspace of $V$ containing $S$ (every subspace containing $S$ contains all linear combinations of $S$).

The answer is **c**.
