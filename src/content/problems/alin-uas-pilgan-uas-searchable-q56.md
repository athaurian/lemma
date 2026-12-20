---
id: 'alin-uas-pilgan-uas-searchable-q56'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 56
question_label: "56"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'determinants'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\operatorname{Det}(\alpha I - A) = 0$'
  - key: 'b'
    text: 'Terdapat solusi tidak trivial SPL homogen $A\mathbf{x} = \alpha\mathbf{x}$'
  - key: 'c'
    text: 'Terdapat vektor $\mathbf{x}$ sedemikian hingga $A\mathbf{x} = \alpha\mathbf{x}$'
  - key: 'd'
    text: '$\alpha$ adalah penyelesaian persamaan karakteristik $\det(A - \alpha I) = 0$'
correct_choice:
  - 'c'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 18)'
rubric_files: []
has_diagram: false
---

## Problem

Kalimat berikut ini yang TIDAK ekuivalen dengan '$\alpha$ adalah nilai eigen $A$' adalah...

## Hint

An eigenvector must be nonzero. Which option forgets that condition?

## Solution

- **a** is equivalent: $\det(\alpha I - A) = (-1)^n \det(A - \alpha I) = 0$.
- **b** is equivalent: a nontrivial solution of $(A - \alpha I)\mathbf{x} = \mathbf{0}$ is exactly an eigenvector.
- **d** is equivalent: it is the definition via the characteristic equation.
- **c** is NOT equivalent as written: it omits $\mathbf{x} \neq \mathbf{0}$, and $\mathbf{x} = \mathbf{0}$ satisfies $A\mathbf{x} = \alpha\mathbf{x}$ for every $\alpha$.

The answer is **c**.
