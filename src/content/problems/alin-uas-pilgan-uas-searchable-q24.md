---
id: 'alin-uas-pilgan-uas-searchable-q24'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 24
question_label: "24"
points: 1
language: "id"
topics:
  - 'linear-systems'
  - 'inner-product-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\mathbf{b}$ berada di $\operatorname{Col}(A)$.'
  - key: 'b'
    text: 'Solusi SPL dan solusi persamaan normalnya sama.'
  - key: 'c'
    text: 'Matriks augmented dan koefisien SPL tersebut mempunyai nulitas yang sama.'
  - key: 'd'
    text: '$\mathbf{b}$ dapat disajikan sebagai kombinasi linear kolom-kolom $A$.'
correct_choice:
  - 'c'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 8)'
rubric_files: []
has_diagram: false
---

## Problem

Diketahui bahwa $A\mathbf{x} = \mathbf{b}$ konsisten, maka kalimat berikut ini yang bisa SALAH adalah...

## Hint

Consistency makes the residual zero. Compare the sizes of $A$ and of the augmented matrix $[A \mid \mathbf{b}]$.

## Solution

If $A\mathbf{x} = \mathbf{b}$ is consistent:

- **a** and **d** are true by definition, since $\mathbf{b} \in \operatorname{Col}(A)$ means $\mathbf{b}$ is a linear combination of the columns.
- **b** is true: a consistent system has minimum residual $0$, so the least squares solutions coincide with the solutions of $A\mathbf{x} = \mathbf{b}$.
- **c** can fail: appending the consistent column $\mathbf{b}$ does not change the rank, so for $A$ of size $m \times n$, $\operatorname{nulitas}([A \mid \mathbf{b}]) = (n+1) - \operatorname{rank}(A) = \operatorname{nulitas}(A) + 1$.

The two nullities differ by one, so the answer is **c**.
