---
id: "alin-uas-pilgan-uas-alin-20-21-1-q57"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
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
    text: '$A^2$ similar dengan $B^2$'
  - key: "b"
    text: 'Jika $A$ dapat didiagonalkan, maka $B^2$ juga dapat didiagonalkan'
  - key: "c"
    text: 'Jika $A$ mempunyai inverse maka $B$ mempunyai inverse'
  - key: "d"
    text: 'Untuk suatu nilai eigen $k$, ruang-ruang eigennya sama.'
correct_choice:
  - "d"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui $A$ dan $B$ adalah matriks-matriks persegi berordo $n \times n$ dan $A$ similar dengan $B$, maka pernyataan-pernyataan berikut BENAR **kecuali**...

## Hint

Similar matrices share eigenvalues and invertibility, but their eigenspaces are related through $P$, not equal.

## Solution

Let $A = PBP^{-1}$.

- **a** is true: $A^2 = P B^2 P^{-1}$, so $A^2$ is similar to $B^2$.
- **b** is true: $A$ diagonalizable implies $B = P^{-1}AP$ is diagonalizable, and the square of a diagonalizable matrix is diagonalizable.
- **c** is true: similar matrices have equal determinants, so $B$ is invertible exactly when $A$ is.
- **d** is false in general: an eigenvector $\mathbf{x}$ of $B$ corresponds to the eigenvector $P\mathbf{x}$ of $A$, so $E_k(A) = P\,E_k(B)$, which differs from $E_k(B)$ unless $P$ preserves the eigenspace. Example: $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, $P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ give $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$. For $k = 2$, $E_2(B) = \operatorname{span}\{(0,1)\}$ but $E_2(A) = \operatorname{span}\{(1,1)\}$.

The answer is **d**.
