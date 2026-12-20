---
id: 'alin-uas-pilgan-uas-searchable-q27'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 27
question_label: "27"
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$f(\mathbf{a}, \mathbf{b}) = a_1b_1 + 2a_2b_2 + a_3b_3$'
  - key: 'b'
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_1 + a_2b_2$'
  - key: 'c'
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle = b_1 + a_2b_2 + 3a_3b_3$'
  - key: 'd'
    text: '$f(\mathbf{a}, \mathbf{b}) = 4a_1b_1 + a_2b_2 - a_3b_3$'
correct_choice:
  - 'a'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 9)'
rubric_files: []
has_diagram: false
---

## Problem

Diberikan ruang vektor $R^3$ dan sembarang vektor $a = (a_1, a_2, a_3)$ dan $b = (b_1, b_2, b_3)$. Fungsi berikut ini yang merupakan hasil kali dalam di $R^3$ adalah...

## Hint

An inner product must be symmetric, bilinear, and positive definite, so check $f(\mathbf{a}, \mathbf{a}) \ge 0$ with equality only for $\mathbf{a} = \mathbf{0}$.

## Solution

Test the three axioms (symmetry, bilinearity, positive definiteness):

- **a** $f(\mathbf{a}, \mathbf{a}) = a_1^2 + 2a_2^2 + a_3^2 \ge 0$, and it is $0$ only when $a_1 = a_2 = a_3 = 0$. It is symmetric and bilinear, so it is an inner product.
- **b** is degenerate: $\langle (0,0,1), (0,0,1) \rangle = 0$ although $(0,0,1) \neq \mathbf{0}$.
- **c** is not symmetric and not linear in $\mathbf{a}$, because of the term $b_1$.
- **d** is not positive definite: $f((0,0,1), (0,0,1)) = -1 < 0$.

The answer is **a**.
