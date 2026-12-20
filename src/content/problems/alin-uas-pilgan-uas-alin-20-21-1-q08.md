---
id: "alin-uas-pilgan-uas-alin-20-21-1-q08"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 8
question_label: "8"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Persamaan normal selalu konsisten'
  - key: "b"
    text: 'Jika $A\mathbf{x} = \mathbf{b}$ konsisten, maka penyelesaian kuadrat terkecilnya sama dengan penyelesaian $A\mathbf{x} = \mathbf{b}$.'
  - key: "c"
    text: 'Jika baris-baris $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal'
  - key: "d"
    text: 'Jika kolom-kolom $A$ bebas linear, maka $A^T A$ mempunyai inverse.'
correct_choice:
  - "c"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan $A\mathbf{x} = \mathbf{b}$, berikut ini merupakan pernyataan tentang penyelesaian kuadrat terkecil yang SALAH adalah...

## Hint

Compare the condition for the least squares solution to be unique with the condition for $A^T A$ to be invertible.

## Solution

The normal equations are $A^T A\mathbf{x} = A^T\mathbf{b}$.

- **a** is true: $\operatorname{Col}(A^T) = \operatorname{Col}(A^T A)$, so $A^T\mathbf{b}$ lies in the column space of $A^T A$ and the system is always consistent.
- **b** is true: if $A\mathbf{x} = \mathbf{b}$ is consistent, every solution of it satisfies the normal equations, and conversely a least squares solution satisfies $A^T(A\mathbf{x} - \mathbf{b}) = \mathbf{0}$, that is $A\mathbf{x} - \mathbf{b} \in \operatorname{Col}(A) \cap \operatorname{Col}(A)^\perp = \{\mathbf{0}\}$, so $A\mathbf{x} = \mathbf{b}$.
- **c** is false: uniqueness of the least squares solution requires the **columns** of $A$ to be independent, not the rows. Counterexample: $A = \begin{pmatrix} 1 & 0 \end{pmatrix}$, $\mathbf{b} = 1$. The rows are independent, but the solutions of $\min (x_1 - 1)^2$ are $x_1 = 1$, $x_2$ arbitrary: infinitely many.
- **d** is true: $A^T A$ is invertible exactly when $A$ has linearly independent columns.

The incorrect statement is **c**.
