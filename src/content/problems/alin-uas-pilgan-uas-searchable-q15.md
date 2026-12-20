---
id: 'alin-uas-pilgan-uas-searchable-q15'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 15
question_label: "15"
points: 1
language: "id"
topics:
  - 'linear-transformations'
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

Jika $T$ adalah transformasi linear di ruang Euclid $T : R^{11} \to R^6$, maka $[T]$ berordo $6 \times 11$.

## Hint

The columns of $[T]$ are the images of the $11$ standard basis vectors, written in $R^6$.

## Solution

The standard matrix $[T]$ of a linear map $T : R^{11} \to R^6$ has one column per domain basis vector, so $11$ columns, and each column is a vector of $R^6$, so $6$ rows. Therefore $[T]$ is $6 \times 11$. The statement is **True**.
