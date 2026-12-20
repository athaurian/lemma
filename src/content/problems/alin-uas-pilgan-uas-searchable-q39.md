---
id: 'alin-uas-pilgan-uas-searchable-q39'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 39
question_label: "39"
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
  - 'matrix-algebra'
  - 'determinants'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\operatorname{Null}(A) = R^n$'
  - key: 'b'
    text: '$A^{-1}$ ortogonal'
  - key: 'c'
    text: '$A^T$ ortogonal'
  - key: 'd'
    text: '$\det(2A) = 2^n\det(A)$'
correct_choice:
  - 'a'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 12)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini BUKAN sifat orthogonal matriks $A_{n \times n}$...

## Hint

An orthogonal matrix is invertible, so its null space is tiny.

## Solution

An orthogonal matrix satisfies $A^T A = I$, hence $A$ is invertible with $A^{-1} = A^T$.

- **a** is NOT a property: invertibility gives $\operatorname{Null}(A) = \{\mathbf{0}\}$, so $\operatorname{Null}(A) = R^n$ only when $n = 0$.
- **b** is true: $(A^{-1})^T A^{-1} = (A^T)^{-1} A^{-1} = (A A^T)^{-1} = I$.
- **c** is true: $A^T = A^{-1}$ is orthogonal.
- **d** is true for every $n \times n$ matrix, by multilinearity of the determinant.

The answer is **a**.
