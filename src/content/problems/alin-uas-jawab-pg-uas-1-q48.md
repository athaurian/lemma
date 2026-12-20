---
id: "alin-uas-jawab-pg-uas-1-q48"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 48
question_label: "48"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 15)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 15)"
has_diagram: false
---

## Problem

Diberikan SPL tidak konsisten $A\mathbf{x} = \mathbf{b}$, solusi penyelesaian kuadrat terkecil dapat diperoleh dengan menghitung $\mathbf{x} = (A^TA)^{-1}(A^T\mathbf{b})$.

## Hint

The formula needs $A^TA$ to be invertible, which fails when the columns of $A$ are dependent.

## Solution

**False.** The least squares solutions are the solutions of the normal equations $A^TA\mathbf{x} = A^T\mathbf{b}$. The explicit formula with $(A^TA)^{-1}$ works only when $A^TA$ is invertible, i.e. when $A$ has linearly independent columns. For $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ and $\mathbf{b} = (1,0)^T$ the system is inconsistent and $A^TA = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}$ is singular, so the formula is undefined even though least squares solutions exist (infinitely many).

## Rubric Notes

Source markings: **False** is highlighted (the intended answer), the saved answer is True.
