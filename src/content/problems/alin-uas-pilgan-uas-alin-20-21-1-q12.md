---
id: "alin-uas-pilgan-uas-alin-20-21-1-q12"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 12
question_label: "12"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "False"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $A$ dapat didiagonalkan, maka $A$ dapat dinyatakan sebagai hasil kali matriks-matriks elementer.

## Hint

Every elementary matrix is invertible. Think of a diagonalizable matrix that is not.

## Solution

Each elementary matrix is invertible, so any product of elementary matrices is invertible. But a diagonalizable matrix need not be invertible: for example

$$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$$

is diagonal (hence diagonalizable) with $\det A = 0$, so it cannot be a product of elementary matrices. The statement is **False**. (It becomes true when $A$ is also invertible, since every invertible matrix is a product of elementary matrices.)
