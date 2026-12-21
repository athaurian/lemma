---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q117"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 57
question_label: "57"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$A^{2}$ similar dengan $B^{2}$'
  - key: "b"
    text: 'jika $A$ dapat didiagonalkan, maka $B^{2}$ juga dapat didiagonalkan'
  - key: "c"
    text: 'jika $A$ mempunyai inverse maka $B$ mempunyai inverse'
  - key: "d"
    text: 'Untuk suatu nilai eigen $\lambda$, ruang-ruang eigennya sama.'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 38)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: d is selected and highlighted."
---

## Problem

Diketahui $A$ dan $B$ adalah matriks-matriks persegi berordo $n \times n$ dan $A$ similar dengan $B$, maka pernyataan-pernyataan berikut BENAR **kecuali**...

a. $A^{2}$ similar dengan $B^{2}$

b. jika $A$ dapat didiagonalkan, maka $B^{2}$ juga dapat didiagonalkan

c. jika $A$ mempunyai inverse maka $B$ mempunyai inverse

d. Untuk suatu nilai eigen $\lambda$, ruang-ruang eigennya sama.

## Hint

Similarity preserves eigenvalues, but eigenspaces are transformed by $P$, not kept equal.

## Solution

Write $B = P^{-1}AP$.

- a. is true: $B^{2} = P^{-1}A^{2}P$.
- b. is true: if $A = QDQ^{-1}$ is diagonalizable, then $B = (Q^{-1}P)^{-1}D(Q^{-1}P)$ is diagonalizable too, and so is $B^{2}$.
- c. is true: $\det(B) = \det(A)$, so both are invertible together.
- d. is false in general: $E_{\lambda}(B) = P^{-1}E_{\lambda}(A)$. The eigenspaces are mapped to each other, not equal. For example $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ have the same eigenvalues but $E_{1}(A) = \operatorname{span}\{(1,0)\}$ while $E_{1}(B) = \operatorname{span}\{(1,0)\}$ and $E_{2}(A) = \operatorname{span}\{(0,1)\}$ while $E_{2}(B) = \operatorname{span}\{(1,1)\}$.

The answer is **d**.
