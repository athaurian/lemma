---
id: 'alin-uas-pilgan-uas-searchable-q35'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 35
question_label: "35"
points: 1
language: "id"
topics:
  - 'vector-spaces'
  - 'matrix-algebra'
difficulty: 3
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\operatorname{Row}(A^T) = \operatorname{Col}(A)$'
  - key: 'b'
    text: '$\operatorname{Row}(A) = \operatorname{Col}(A)$'
  - key: 'c'
    text: '$\operatorname{Row}(A) = \operatorname{Row}(A^T)$'
  - key: 'd'
    text: 'Semua jawaban a, b, c BISA benar'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 11)'
rubric_files: []
has_diagram: false
---

## Problem

$A$ matriks persegi, maka berikut ini pernyataan yang **BISA** benar adalah...

## Hint

The row space of $A^T$ is the column space of $A$. Try a symmetric matrix to make the other two equalities hold.

## Solution

- **a** is in fact always true: $\operatorname{Row}(A^T) = \operatorname{Col}(A)$.
- **b** and **c** can both hold: if $A = A^T$ (for example $A = I$ or any symmetric matrix), then $\operatorname{Row}(A) = \operatorname{Col}(A) = \operatorname{Row}(A^T)$.

Since a is always true and b, c are possible, all three can be true simultaneously. The answer is **d**.
