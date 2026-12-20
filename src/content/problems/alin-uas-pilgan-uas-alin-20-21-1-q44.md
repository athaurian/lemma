---
id: "alin-uas-pilgan-uas-alin-20-21-1-q44"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 44
question_label: "44"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Persamaan karakteristik $A$ adalah $(\lambda - 1)(\lambda + 2)^3(\lambda + 1)(\lambda - 2)^2 = 0$, maka $\operatorname{Col}(A) = R^7$.

## Hint

The degree gives the size of $A$. The determinant is the product of the eigenvalues.

## Solution

The characteristic polynomial has degree

$$1 + 3 + 1 + 2 = 7,$$

so $A$ is $7 \times 7$. Its eigenvalues are $1, -2, -1, 2$, all different from $0$, hence

$$\det A = 1 \cdot (-2)^3 \cdot (-1) \cdot 2^2 \neq 0.$$

Therefore $A$ is invertible and its columns span $R^7$, that is $\operatorname{Col}(A) = R^7$. The statement is **True**.
