---
id: "alin-uas-pilgan-uas-alin-20-21-1-q15"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 15
question_label: "15"
points: 1
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "True"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $T$ adalah transformasi linear di ruang Euclid $T : R^{11} \to R^6$, maka $[T]$ berordo $6 \times 11$.

## Hint

Count the entries: one column per input coordinate, one row per output coordinate.

## Solution

The standard matrix of $T$ is

$$[T] = \big[\, T(\mathbf{e}_1) \quad T(\mathbf{e}_2) \quad \cdots \quad T(\mathbf{e}_{11}) \,\big],$$

where $\mathbf{e}_1, \dots, \mathbf{e}_{11}$ is the standard basis of $R^{11}$. Each image $T(\mathbf{e}_j)$ is a vector in $R^6$, so it contributes a column with $6$ entries: $[T]$ has $6$ rows and $11$ columns, that is order $6 \times 11$. The statement is **True**.
