---
id: 'alin-uas-pilgan-uas-searchable-q16'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 16
question_label: "16"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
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

Untuk suatu matriks $A$, multiplisitas geometri dari setiap nilai Eigen kurang dari atau sama dengan multiplisitas aljabarnya.

## Hint

The eigenspace $E_\lambda$ is contained in the generalized eigenspace of $\lambda$.

## Solution

For an eigenvalue $\lambda$ of an $n \times n$ matrix $A$, the geometric multiplicity is $\dim E_\lambda = n - \operatorname{rank}(A - \lambda I)$, the number of independent eigenvectors, while the algebraic multiplicity is the exponent of $(\lambda - x)$ in the characteristic polynomial. Choosing a basis of $E_\lambda$ and extending it to a basis of $R^n$ puts $A$ in block triangular form, which shows

$$1 \le \dim E_\lambda \le \text{algebraic multiplicity of } \lambda.$$

The statement is **True**.
