---
id: 'alin-uas-pilgan-uas-searchable-q62'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 62
question_label: "62"
points: 1
language: "id"
topics:
  - 'vectors-in-plane-and-space'
  - 'inner-product-spaces'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$|\mathbf{a}|^2 = \mathbf{a} \cdot \mathbf{a}$'
  - key: 'b'
    text: '$|k\mathbf{a}| = k|\mathbf{a}|$'
  - key: 'c'
    text: '$|\mathbf{a} - \mathbf{b}|^2 = |\mathbf{a}|^2 + |\mathbf{b}|^2 - 2|\mathbf{a}||\mathbf{b}|$'
  - key: 'd'
    text: '$|\mathbf{a}| + |\mathbf{b}| = |\mathbf{a} + \mathbf{b}|$'
correct_choice:
  - 'a'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 20)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini sifat panjang vektor di ruang Euclid adalah...

## Hint

Which identity holds for every vector and every scalar, keeping in mind that lengths are never negative?

## Solution

- **a** is the definition of the norm, $|\mathbf{a}| = \sqrt{\mathbf{a} \cdot \mathbf{a}}$, so $|\mathbf{a}|^2 = \mathbf{a} \cdot \mathbf{a}$. It is always true.
- **b** fails for $k < 0$: $|k\mathbf{a}| = |k|\,|\mathbf{a}|$, for example $|-2\mathbf{a}| = 2|\mathbf{a}|$.
- **c** is missing the cross term: $|\mathbf{a} - \mathbf{b}|^2 = |\mathbf{a}|^2 - 2\,\mathbf{a} \cdot \mathbf{b} + |\mathbf{b}|^2$, and $\mathbf{a} \cdot \mathbf{b}$ is not $|\mathbf{a}||\mathbf{b}|$ in general.
- **d** is the triangle inequality written as equality, false in general (it is $\le$).

The answer is **a**.
