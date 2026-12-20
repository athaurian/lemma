---
id: 'alin-uas-pilgan-uas-searchable-q34'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 34
question_label: "34"
points: 1
language: "id"
topics:
  - 'linear-systems'
  - 'matrix-algebra'
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Hasil kali semua nilai eigen matriks $A$ adalah nol.'
  - key: 'b'
    text: 'Jika $f : R^n \to R^n$ dan $f(\mathbf{x}) = A\mathbf{x}$, maka $\operatorname{Range}(f) = R^n - \{\mathbf{0}\}$.'
  - key: 'c'
    text: 'Persamaan $A\mathbf{x} = \mathbf{0}$ mempunyai tak hingga banyak solusi.'
  - key: 'd'
    text: 'Himpunan kolom-kolom $A$ merupakan basis $R^n$.'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 11)'
rubric_files: []
has_diagram: false
---

## Problem

$A$ adalah matriks persegi sedemikian hingga persamaan $A\mathbf{x} = \mathbf{b}$ konsisten untuk setiap $\mathbf{b} \in R^n$. Maka...

## Hint

Consistency for every right-hand side means the columns span $R^n$. A square matrix with spanning columns is invertible.

## Solution

If $A\mathbf{x} = \mathbf{b}$ is solvable for every $\mathbf{b}$, then $\operatorname{Col}(A) = R^n$, so the $n$ columns of the square matrix $A$ span $R^n$ and are linearly independent. Hence $A$ is invertible.

- **a** is false: $\prod \lambda_i = \det A \neq 0$.
- **b** is false: $\operatorname{Range}(f) = R^n$, which contains $\mathbf{0}$.
- **c** is false: $A\mathbf{x} = \mathbf{0}$ has only the trivial solution.
- **d** is true: a linearly independent spanning set of $n$ vectors is a basis.

The answer is **d**.
