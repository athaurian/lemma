---
id: "alin-uas-jawab-pg-uas-1-q38"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 38
question_label: "38"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 12)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 12)"
has_diagram: false
---

## Problem

$A$ similar dengan $B$, maka $A$ dan $B$ memiliki inverse yang sama.

## Hint

Similar matrices have similar inverses: if $A = PBP^{-1}$ then $A^{-1} = PB^{-1}P^{-1}$.

## Solution

**False.** Similarity gives $A = PBP^{-1}$, hence $A^{-1} = PB^{-1}P^{-1}$, which is similar to $B^{-1}$ but usually different. For example $A = \begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}$ are similar (conjugate by a permutation), yet $A^{-1} = \begin{bmatrix} 1/2 & 0 \\ 0 & 1/3 \end{bmatrix} \neq B^{-1}$.

## Rubric Notes

Source markings: **False** is highlighted and also saved.
