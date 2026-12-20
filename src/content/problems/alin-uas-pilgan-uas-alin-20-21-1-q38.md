---
id: "alin-uas-pilgan-uas-alin-20-21-1-q38"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 38
question_label: "38"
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ similar dengan $B$, maka $A$ dan $B$ memiliki inverse yang sama.

## Hint

Similar matrices share invertibility, but the inverse of $PBP^{-1}$ is not $B^{-1}$.

## Solution

Similar matrices are both invertible or both singular, but their inverses are generally different: if $A = PBP^{-1}$ and $B$ is invertible, then

$$A^{-1} = P B^{-1} P^{-1},$$

which equals $B^{-1}$ only when $P$ commutes with $B$. Counterexample: with $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ and $P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$,

$$A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}, \qquad A^{-1} = \begin{pmatrix} 1 & -1/2 \\ 0 & 1/2 \end{pmatrix} \neq B^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & 1/2 \end{pmatrix}.$$

The statement is **False**.
