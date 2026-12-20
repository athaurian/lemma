---
id: 'alin-uas-pilgan-uas-searchable-q46'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 46
question_label: "46"
points: 1
language: "id"
topics:
  - 'matrix-algebra'
  - 'vector-spaces'
  - 'inner-product-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\operatorname{Null}(A) = \{0\}$'
  - key: 'b'
    text: 'Himpunan kolom-kolom $A$ merupakan basis ortogonal'
  - key: 'c'
    text: '$\operatorname{Null}(A)$ ortogonal komplemen dengan $\operatorname{Null}(A^T)$'
  - key: 'd'
    text: '$\operatorname{Row}(A^T) = \operatorname{Row}(A)$'
correct_choice:
  - 'b'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 15)'
rubric_files: []
has_diagram: false
---

## Problem

$A$ adalah matriks $n \times n$ yang mempunyai inverse, maka pernyataan berikut BENAR, **kecuali**...

## Hint

Invertibility makes the columns a basis, but a basis need not be orthogonal.

## Solution

Since $A$ is invertible:

- **a** is true: $\operatorname{Null}(A) = \{\mathbf{0}\}$.
- **b** is NOT guaranteed: the columns of $A$ form a basis of $R^n$, but they need not be orthogonal. For $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ the columns are independent but not orthogonal.
- **c** is true: both null spaces are $\{\mathbf{0}\}$, which is orthogonal to itself.
- **d** is true: $\operatorname{Row}(A^T) = \operatorname{Col}(A) = R^n = \operatorname{Row}(A)$.

The answer is **b**.
