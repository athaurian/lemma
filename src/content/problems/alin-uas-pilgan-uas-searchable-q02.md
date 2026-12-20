---
id: 'alin-uas-pilgan-uas-searchable-q02'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 2
question_label: "2"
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
  - 'False'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 1)'
rubric_files: []
has_diagram: false
---

## Problem

Jika $A = PDP^{-1}$ dengan $D$ matriks diagonal, maka $D$ juga merupakan hasil diagonalisasi dari $A^k$ dengan $k$ bilangan bulat positif.

## Hint

Raise the factorization to the $k$-th power and watch which factor becomes diagonal.

## Solution

From $A = PDP^{-1}$ we get, for every positive integer $k$,

$$A^k = PD^kP^{-1}.$$

Since $D$ is diagonal, $D^k$ is diagonal (its entries are the $k$-th powers of the diagonal entries of $D$), so the diagonal matrix obtained by diagonalizing $A^k$ is $D^k$, not $D$. For example $D = \operatorname{diag}(1,2)$ gives $D^2 = \operatorname{diag}(1,4) \neq D$. The claim only holds when $k = 1$ (or when every diagonal entry of $D$ is $0$ or $1$). The statement is **False**.
