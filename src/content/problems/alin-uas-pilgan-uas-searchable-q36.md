---
id: 'alin-uas-pilgan-uas-searchable-q36'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 36
question_label: "36"
points: 1
language: "id"
topics:
  - 'linear-transformations'
  - 'inner-product-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Sudut antara $2\mathbf{a}$ dan $2\mathbf{b}$ sama dengan sudut antara $T(\mathbf{a})$ dan $T(\mathbf{b})$'
  - key: 'b'
    text: '$\mathbf{a}$ dan $T(\mathbf{a})$ mempunyai panjang yang sama'
  - key: 'c'
    text: '$(\operatorname{Det}([T]))^2 = 1$'
  - key: 'd'
    text: 'Semua jawaban lain BENAR'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 12)'
rubric_files: []
has_diagram: false
---

## Problem

$T : R^3 \to R^3$ merupakan isometri, maka...

## Hint

An isometry preserves inner products, hence lengths and angles. Its standard matrix is orthogonal.

## Solution

An isometry $T$ satisfies $\langle T(\mathbf{a}), T(\mathbf{b}) \rangle = \langle \mathbf{a}, \mathbf{b} \rangle$, so its standard matrix is orthogonal.

- **a** is true: scaling both vectors by $2$ does not change the angle, and $\angle(T(2\mathbf{a}), T(2\mathbf{b})) = \angle(2\mathbf{a}, 2\mathbf{b}) = \angle(\mathbf{a}, \mathbf{b})$.
- **b** is true: $|T(\mathbf{a})| = |\mathbf{a}|$.
- **c** is true: an orthogonal matrix has $\det = \pm 1$, so $(\det [T])^2 = 1$.

The answer is **d**.
