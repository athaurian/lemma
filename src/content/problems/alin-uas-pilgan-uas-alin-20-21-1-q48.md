---
id: "alin-uas-pilgan-uas-alin-20-21-1-q48"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 48
question_label: "48"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "False"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan SPL tidak konsisten $A\mathbf{x} = \mathbf{b}$, solusi penyelesaian kuadrat terkecil dapat diperoleh dengan menghitung $\mathbf{x} = (A^T A)^{-1}(A^T \mathbf{b})$.

## Hint

The formula inverts $A^T A$. When is that matrix invertible?

## Solution

The least squares solutions are the solutions of the normal equations

$$A^T A\,\mathbf{x} = A^T \mathbf{b}.$$

The formula $\mathbf{x} = (A^T A)^{-1}A^T\mathbf{b}$ is valid only when $A^T A$ is invertible, that is when $A$ has linearly independent columns (full column rank). Without that hypothesis the formula cannot be computed: for

$$A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} 1 \\ 0 \end{pmatrix},$$

$A^T A = \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}$ is singular, while the normal equations are still consistent and have infinitely many least squares solutions ($x_1 + x_2 = 1/2$). So the formula does not always give the least squares solution: the statement is **False** (it is true when the columns of $A$ are independent).
