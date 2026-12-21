---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q98"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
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
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: False is selected and highlighted."
---

## Problem

$A$ similar dengan $B$, maka $A$ dan $B$ memiliki inverse yang sama.

## Hint

Similarity means $A = PBP^{-1}$. What happens to the inverse of each side?

## Solution

The statement is **False**. If $A = PBP^{-1}$ and $B$ is invertible, then

$$A^{-1} = (PBP^{-1})^{-1} = PB^{-1}P^{-1},$$

so $A^{-1}$ and $B^{-1}$ are similar, not equal. For example $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ are similar, but their inverses differ. Similar matrices do have the same determinant, so they are invertible together.
