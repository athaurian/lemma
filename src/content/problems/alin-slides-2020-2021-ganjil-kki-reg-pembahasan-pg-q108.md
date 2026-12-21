---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q108"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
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
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected and False is highlighted as the corrected answer."
---

## Problem

Diberikan SPL tidak konsisten $A\mathbf{x} = \mathbf{b}$, solusi penyelesaian kuadrat terkecil dapat diperoleh dengan menghitung $\mathbf{x} = (A^{T}A)^{-1}(A^{T}\mathbf{b})$.

## Hint

The formula needs $A^{T}A$ invertible, which fails when the columns of $A$ are linearly dependent.

## Solution

The statement is **False**. The formula is valid only when $A^{T}A$ is invertible, equivalently when the columns of $A$ are linearly independent. If they are dependent, the normal equation $A^{T}A\mathbf{x} = A^{T}\mathbf{b}$ is consistent but has infinitely many solutions, so no inverse exists. For example with $A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ and $\mathbf{b} = (1, 2)$, the normal equation reduces to $2x + 2y = 3$, with infinitely many least-squares solutions.
