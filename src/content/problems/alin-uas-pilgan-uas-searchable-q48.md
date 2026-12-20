---
id: 'alin-uas-pilgan-uas-searchable-q48'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 48
question_label: "48"
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
  - 'linear-systems'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice:
  - 'False'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 15)'
rubric_files: []
has_diagram: false
---

## Problem

Diberikan SPL tidak konsisten $A\mathbf{x} = \mathbf{b}$, solusi penyelesaian kuadrat terkecil dapat diperoleh dengan menghitung $\mathbf{x} = (A^T A)^{-1}(A^T\mathbf{b})$.

## Hint

The formula needs $A^T A$ to be invertible. That requires linearly independent columns of $A$.

## Solution

Least squares solutions solve the normal equations $A^T A\mathbf{x} = A^T\mathbf{b}$. The explicit formula $\mathbf{x} = (A^T A)^{-1}A^T\mathbf{b}$ is valid only when $A^T A$ is invertible, which happens exactly when the columns of $A$ are linearly independent.

Counterexample: $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$. The system is inconsistent, $A^T A = \operatorname{diag}(1,1,0)$ is singular, and every $\mathbf{x} = (0,0,t)$ is a least squares solution. The statement is **False** in general.
