---
id: "alin-uas-pilgan-uas-alin-20-21-1-q35"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 35
question_label: "35"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Row}(A^T) = \operatorname{Col}(A)$'
  - key: "b"
    text: '$\operatorname{Row}(A) = \operatorname{Col}(A)$'
  - key: "c"
    text: '$\operatorname{Row}(A) = \operatorname{Row}(A^T)$'
  - key: "d"
    text: 'Semua jawaban a, b, c BISA benar'
correct_choice:
  - "d"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ matriks persegi, maka berikut ini pernyataan yang BISA benar adalah...

## Hint

Start from the identity $\operatorname{Row}(A^T) = \operatorname{Col}(A)$, then look for examples where the other equalities hold.

## Solution

- **a** is in fact always true: the rows of $A^T$ are the columns of $A$.
- **b** can be true: for any symmetric matrix $A = A^T$, $\operatorname{Row}(A) = \operatorname{Col}(A)$.
- **c** can be true: again for symmetric $A$, $\operatorname{Row}(A) = \operatorname{Row}(A^T)$.

Example: $A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ makes a, b and c all true simultaneously. So all three can be true and the answer is **d**.
