---
id: 'alin-uas-pilgan-uas-searchable-q13'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 13
question_label: "13"
points: 1
language: "id"
topics:
  - 'vector-spaces'
  - 'matrix-algebra'
difficulty: 1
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
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 5)'
rubric_files: []
has_diagram: false
---

## Problem

Jika $\mathbf{u}$ tegak lurus dengan semua vektor di $\operatorname{Row}(A)$ maka $A\mathbf{u} = \mathbf{0}$.

## Hint

The row space and the null space are orthogonal complements.

## Solution

Each row of $A$ lies in $\operatorname{Row}(A)$, so $\mathbf{u}$ is orthogonal to every row $\mathbf{a}_i$. Therefore each entry of $A\mathbf{u}$ is the dot product $\mathbf{a}_i \cdot \mathbf{u} = 0$, which gives $A\mathbf{u} = \mathbf{0}$. Equivalently, $\operatorname{Row}(A)^\perp = \operatorname{Null}(A)$. The statement is **True**.
