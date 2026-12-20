---
id: "alin-uas-pilgan-uas-alin-20-21-1-q06"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 6
question_label: "6"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Multiplisitas aljabar untuk setiap nilai eigen adalah $1$.'
  - key: "b"
    text: 'Multiplisitas geometri setiap nilai eigen sama dengan multiplisitas aljabarnya'
  - key: "c"
    text: '$A$ dapat didiagonalkan'
  - key: "d"
    text: '$A$ memiliki invers'
correct_choice:
  - "d"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Defective item: every option is true for a 3x3 matrix with eigenvalues 1, -1, -2 (det A = 2). d is recorded because the exam review copy marks it as the key.'
  - 'The eigenvalues and matrix size were checked at 600 dpi against the scan.'
---

## Problem

Jika $A$ matriks berordo $3 \times 3$ mempunyai nilai-nilai eigen $1, -1$ dan $-2$, maka dapat disimpulkan pernyataan berikut benar, **kecuali**...

## Hint

Three distinct eigenvalues in a $3 \times 3$ matrix settle most of the options. The determinant is the product of the eigenvalues.

## Solution

The three eigenvalues $1, -1, -2$ are distinct and $A$ is $3 \times 3$, so $\det(A - \lambda I) = (\lambda - 1)(\lambda + 1)(\lambda + 2)$ up to sign.

- **a** holds: each eigenvalue appears with algebraic multiplicity $1$.
- **b** holds: for distinct eigenvalues the geometric multiplicity equals the algebraic multiplicity, both $1$.
- **c** holds: three linearly independent eigenvectors exist, so $A$ is diagonalizable.
- **d:** $\det A = 1 \cdot (-1) \cdot (-2) = 2 \neq 0$, so $A$ is invertible and d is actually true as well.

All four statements are true for such $A$, so the item has no false option as printed. The recorded answer **d** follows the exam's key. The entry flags the defect rather than inventing a counterexample.
