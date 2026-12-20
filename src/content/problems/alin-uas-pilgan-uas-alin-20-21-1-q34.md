---
id: "alin-uas-pilgan-uas-alin-20-21-1-q34"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 34
question_label: "34"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Hasil kali semua nilai eigen matriks $A$ adalah nol.'
  - key: "b"
    text: 'Jika $f : R^n \to R^n$ dan $f(\mathbf{x}) = A\mathbf{x}$, maka $\operatorname{Range}(f) = R^n - \{\mathbf{0}\}$.'
  - key: "c"
    text: 'Persamaan $A\mathbf{x} = \mathbf{0}$ mempunyai tak hingga banyak solusi.'
  - key: "d"
    text: 'Himpunan kolom-kolom $A$ merupakan basis $R^n$.'
correct_choice:
  - "d"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ adalah matriks persegi sedemikian hingga persamaan $A\mathbf{x} = \mathbf{b}$ konsisten untuk setiap $\mathbf{b} \in R^n$. Maka...

## Hint

Consistency for every right-hand side means the columns of $A$ span $R^n$. For a square matrix that is full rank.

## Solution

$A\mathbf{x} = \mathbf{b}$ is solvable for every $\mathbf{b}$ exactly when $\operatorname{Col}(A) = R^n$. As $A$ is $n \times n$, this means $\operatorname{rank}(A) = n$, that is $A$ is invertible.

- **a** is false: $\det A$ equals the product of the eigenvalues and $\det A \neq 0$.
- **b** is false: the range is all of $R^n$, and $\mathbf{0}$ belongs to it.
- **c** is false: $A\mathbf{x} = \mathbf{0}$ has only the trivial solution.
- **d** is true: $n$ independent columns spanning $R^n$ form a basis.

The answer is **d**.
