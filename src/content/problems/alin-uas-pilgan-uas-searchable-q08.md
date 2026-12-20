---
id: 'alin-uas-pilgan-uas-searchable-q08'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 8
question_label: "8"
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
  - 'linear-systems'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Persamaan normal selalu konsisten'
  - key: 'b'
    text: 'Jika $A\mathbf{x} = \mathbf{b}$ konsisten, maka penyelesaian kuadrat terkecilnya sama dengan penyelesaian $A\mathbf{x} = \mathbf{b}$.'
  - key: 'c'
    text: 'Jika baris-baris $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal'
  - key: 'd'
    text: 'Jika kolom-kolom $A$ bebas linear, maka $A^T A$ mempunyai inverse.'
correct_choice:
  - 'c'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 3)'
rubric_files: []
has_diagram: false
---

## Problem

Diberikan $A\mathbf{x} = \mathbf{b}$, berikut ini merupakan pernyataan tentang penyelesaian kuadrat terkecil yang **SALAH** adalah...

## Hint

Uniqueness of the least squares solution comes from independent columns, not rows.

## Solution

The least squares solutions solve the normal equations $A^T A\mathbf{x} = A^T\mathbf{b}$.

- **a** is true: $A^T\mathbf{b} \in \operatorname{Col}(A^T) = \operatorname{Col}(A^T A)$, so the normal equations are consistent.
- **b** is true: when $A\mathbf{x} = \mathbf{b}$ is consistent, the minimum residual is $0$, so the least squares solutions are exactly the solutions of $A\mathbf{x} = \mathbf{b}$.
- **c** is false: the least squares solution is unique exactly when the **columns** of $A$ are linearly independent (then $A^T A$ is invertible). Independent rows do not prevent non-uniqueness. For $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$ the rows are independent, but $A^T A = \operatorname{diag}(1,1,0)$ is singular and the least squares solution is not unique.
- **d** is true: if $A\mathbf{x} = \mathbf{0}$ then $\mathbf{x}^T A^T A \mathbf{x} = |A\mathbf{x}|^2 = 0$, so $\mathbf{x} = \mathbf{0}$ and $A^T A$ is invertible.

The answer is **c**.
