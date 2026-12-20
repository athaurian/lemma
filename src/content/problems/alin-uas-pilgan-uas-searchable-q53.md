---
id: 'alin-uas-pilgan-uas-searchable-q53'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 53
question_label: "53"
points: 1
language: "id"
topics:
  - 'linear-systems'
  - 'vector-spaces'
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
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 17)'
rubric_files: []
has_diagram: false
---

## Problem

$A\mathbf{x} = \mathbf{0}$ adalah SPL homogen over-determined, maka nulitas($A$) pasti bernilai positif.

## Hint

An overdetermined system has more equations than unknowns, but the columns can still be independent.

## Solution

Overdetermined only means $A$ has more rows than columns. The homogeneous system is always consistent, but the nullity can be zero when the columns are linearly independent.

Example: $A = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ is $2 \times 1$ (overdetermined), and $A\mathbf{x} = 0$ gives $x = 0$, so $\operatorname{nulitas}(A) = 1 - 1 = 0$, which is not positive. The statement is **False**.
