---
id: 'alin-uas-pilgan-uas-searchable-q20'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 20
question_label: "20"
points: 1
language: "id"
topics:
  - 'vector-spaces'
  - 'linear-systems'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice:
  - 'True'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 6)'
rubric_files: []
has_diagram: false
---

## Problem

$A$ matriks persegi dan SPL $A\mathbf{x} = \mathbf{b}$ mempunyai solusi tunggal, maka $\operatorname{Row}(A) = \operatorname{Col}(A)$

## Hint

A unique solution for one $\mathbf{b}$ forces the null space to be trivial.

## Solution

If $A$ were singular, its null space would contain a nonzero vector $\mathbf{h}$, and from one solution $\mathbf{x}_0$ we would get infinitely many solutions $\mathbf{x}_0 + t\mathbf{h}$. A unique solution therefore forces $A$ to be invertible, so $\operatorname{rank}(A) = n$. Both $\operatorname{Row}(A)$ and $\operatorname{Col}(A)$ are then equal to $R^n$. The statement is **True**.
