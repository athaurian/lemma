---
id: 'alin-uas-pilgan-uas-searchable-q44'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 44
question_label: "44"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'vector-spaces'
  - 'determinants'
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
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 14)'
rubric_files: []
has_diagram: false
---

## Problem

Persamaan karakteristik $A$ adalah $(\lambda - 1)(\lambda + 2)^3(\lambda + 1)(\lambda - 2)^2 = 0$, maka $\operatorname{Col}(A) = R^7$.

## Hint

The degree of the polynomial gives the size of $A$. Check whether $0$ is an eigenvalue.

## Solution

The characteristic polynomial has degree $1 + 3 + 1 + 2 = 7$, so $A$ is $7 \times 7$. Its eigenvalues are

$$\lambda \in \{1, -2, -1, 2\},$$

and none is $0$. Therefore $\det(A) \neq 0$, $A$ is invertible, and its columns span and are independent in $R^7$,

$$\operatorname{Col}(A) = R^7.$$

The statement is **True**.
