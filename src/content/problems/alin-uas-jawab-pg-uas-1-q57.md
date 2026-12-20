---
id: "alin-uas-jawab-pg-uas-1-q57"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 57
question_label: "57"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$A^2$ similar dengan $B^2$"
  - key: "b"
    text: "Jika $A$ dapat didiagonalkan, maka $B^2$ juga dapat didiagonalkan"
  - key: "c"
    text: "Jika $A$ mempunyai inverse maka $B$ mempunyai inverse"
  - key: "d"
    text: "Untuk suatu nilai eigen $k$, ruang-ruang eigennya sama."
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 18)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 18)"
has_diagram: false
---

## Problem

Diketahui $A$ dan $B$ adalah matriks-matriks persegi berordo $n \times n$ dan $A$ similar dengan $B$, maka pernyataan-pernyataan berikut BENAR **kecuali**...

a. $A^2$ similar dengan $B^2$

b. Jika $A$ dapat didiagonalkan, maka $B^2$ juga dapat didiagonalkan

c. Jika $A$ mempunyai inverse maka $B$ mempunyai inverse

d. Untuk suatu nilai eigen $k$, ruang-ruang eigennya sama.

## Hint

Similar matrices share eigenvalues, but their eigenvectors are related by the change-of-basis matrix, not identical.

## Solution

The answer is **d**. If $A = PBP^{-1}$, then the eigenspaces satisfy $E_A(\lambda) = P\,E_B(\lambda)$, which is usually not the same set. Statement a holds because $A^2 = P B^2 P^{-1}$. Statement b holds because $B$ is diagonalizable too, and a power of a diagonalizable matrix is diagonalizable. Statement c holds because $\det A = \det B \neq 0$.

## Rubric Notes

Source markings: **d** is highlighted and also saved.
