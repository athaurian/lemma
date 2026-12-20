---
id: 'alin-uas-pilgan-uas-searchable-q12'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 12
question_label: "12"
points: 1
language: "id"
topics:
  - 'matrix-algebra'
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice:
  - 'False'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 4)'
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ dapat didiagonalkan, maka $A$ dapat dinyatakan sebagai hasil kali matriks-matriks elementer.

## Hint

Elementary matrices are invertible. Look for a diagonalizable matrix that is not.

## Solution

Every elementary matrix is invertible, so any product of elementary matrices is invertible. But a diagonalizable matrix can be singular: for example $A = \operatorname{diag}(1,0)$ is diagonal (hence diagonalizable) and has determinant $0$,

$$\det(A) = 1 \cdot 0 = 0,$$

so it cannot equal a product of elementary matrices. (The statement does hold when $A$ is also invertible, because then $A = PDP^{-1}$ with $P$ and $D$ invertible, and every invertible matrix is a product of elementary matrices.) The statement is **False** in general.
