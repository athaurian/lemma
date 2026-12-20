---
id: 'alin-uas-pilgan-uas-searchable-q38'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 38
question_label: "38"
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
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 12)'
rubric_files: []
has_diagram: false
---

## Problem

$A$ similar dengan $B$, maka $A$ dan $B$ memiliki inverse yang sama.

## Hint

Similar matrices have similar inverses, not equal ones.

## Solution

If $B = P^{-1}AP$, then $B^{-1} = P^{-1}A^{-1}P$, so $A^{-1}$ and $B^{-1}$ are similar, not equal in general.

Counterexample: with $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ and $P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$,

$$B = P^{-1}AP = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & -1 \\ 0 & 2 \end{pmatrix},$$

$$A^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & \tfrac{1}{2} \end{pmatrix}, \qquad B^{-1} = \begin{pmatrix} 1 & \tfrac{1}{2} \\ 0 & \tfrac{1}{2} \end{pmatrix},$$

and $A^{-1} \neq B^{-1}$. The statement is **False**.
