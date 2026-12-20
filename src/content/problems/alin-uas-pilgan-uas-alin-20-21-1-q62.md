---
id: "alin-uas-pilgan-uas-alin-20-21-1-q62"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 62
question_label: "62"
points: 1
language: "id"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$|\mathbf{a}|^2 = \mathbf{a} \cdot \mathbf{a}$'
  - key: "b"
    text: '$|k\mathbf{a}| = k|\mathbf{a}|$'
  - key: "c"
    text: '$|\mathbf{a} - \mathbf{b}|^2 = |\mathbf{a}|^2 + |\mathbf{b}|^2 - 2|\mathbf{a}||\mathbf{b}|$'
  - key: "d"
    text: '$|\mathbf{a}| + |\mathbf{b}| = |\mathbf{a} + \mathbf{b}|$'
correct_choice:
  - "a"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini sifat panjang vektor di ruang Euclid adalah...

## Hint

Use $|\mathbf{a}|^2 = \mathbf{a} \cdot \mathbf{a}$ and test the others with simple vectors.

## Solution

- **a** is the definition of the length: $|\mathbf{a}| = \sqrt{\mathbf{a}\cdot\mathbf{a}}$, so $|\mathbf{a}|^2 = \mathbf{a}\cdot\mathbf{a}$. True.
- **b** fails for $k < 0$: the correct identity is $|k\mathbf{a}| = |k|\,|\mathbf{a}|$.
- **c** fails in general: the correct expansion is $|\mathbf{a} - \mathbf{b}|^2 = |\mathbf{a}|^2 + |\mathbf{b}|^2 - 2\,\mathbf{a}\cdot\mathbf{b}$. For $\mathbf{a} = (1,0)$ and $\mathbf{b} = (0,1)$: the left side is $|(1,-1)|^2 = 2$, while the right side is $1 + 1 - 2\cdot 1\cdot 1 = 0$.
- **d** fails in general: it is the triangle inequality, an equality only when one vector is a nonnegative multiple of the other. For $\mathbf{a} = (1,0)$, $\mathbf{b} = (0,1)$: $2 \neq \sqrt{2}$.

The answer is **a**.
