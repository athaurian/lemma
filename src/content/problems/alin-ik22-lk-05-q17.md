---
id: "alin-ik22-lk-05-q17"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 17
question_label: "B.6"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "BENAR"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 8)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Part B of the source numbers its statements 1, 3, 4, 5, 6, 7, 8, 9. Item 2 is absent from the source."
---

## Problem

Jika $A$ matriks ortogonal maka $A^T$ dan $A^{-1}$ juga ortogonal.

## Hint

A matrix is orthogonal when $A^T A = A A^T = I$. Use this equation for the transpose and remember what the inverse of an orthogonal matrix is.

## Solution

Benar (true). Since $A$ is orthogonal, $A^T A = A A^T = I$, and in particular $A$ is invertible with $A^{-1} = A^T$.

For the transpose,
$$(A^T)^T A^T = A A^T = I,$$
so $A^T$ is orthogonal. Since $A^{-1} = A^T$, the inverse is the same matrix as the transpose, hence also orthogonal.