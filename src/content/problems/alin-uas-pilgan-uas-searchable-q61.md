---
id: 'alin-uas-pilgan-uas-searchable-q61'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 61
question_label: "61"
points: 1
language: "id"
topics:
  - 'linear-transformations'
  - 'vector-spaces'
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
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 20)'
rubric_files: []
has_diagram: false
---

## Problem

Diketahui bahwa $T$ adalah operator linear di ruang Euclid, maka $\dim(\operatorname{Kernel}(T)) + \dim(\operatorname{Range}(T)) =$ banyaknya kolom $[T]$.

## Hint

This is the rank-nullity theorem: nullity plus rank equals the number of columns.

## Solution

For a linear map $T : R^n \to R^m$ with standard matrix $[T]$ of size $m \times n$, the rank-nullity theorem states

$$\operatorname{nulitas}([T]) + \operatorname{rank}([T]) = n,$$

where $\operatorname{nulitas}([T]) = \dim \operatorname{Kernel}(T)$, $\operatorname{rank}([T]) = \dim \operatorname{Col}([T]) = \dim \operatorname{Range}(T)$, and $n$ is the number of columns of $[T]$. The statement is **True**.
