---
id: "alin-uas-jawab-pg-uas-1-q02"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 2
question_label: "2"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 1)"
has_diagram: false
---

## Problem

Jika $A = PDP^{-1}$ dengan $D$ matriks diagonal, maka $D$ juga merupakan hasil diagonalisasi dari $A^k$ dengan $k$ bilangan bulat positif.

## Hint

Raise the factorization to the $k$-th power and see which diagonal matrix appears.

## Solution

**False.** From $A = PDP^{-1}$ we get $A^k = PD^kP^{-1}$, so the diagonal matrix in this diagonalization is $D^k$, not $D$. For example $A = \operatorname{diag}(2,3) = PDP^{-1}$ with $P = I$ and $D = \operatorname{diag}(2,3)$, but $A^2 = \operatorname{diag}(4,9) \neq D$. The statement would be true only if every diagonal entry of $D$ satisfied $d^k = d$.

## Rubric Notes

Source markings: **False** is highlighted and also saved.
