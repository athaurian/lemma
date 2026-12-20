---
id: "alin-ik22-lk-05-q18"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 18
question_label: "B.7"
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "SALAH"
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

Matriks nol ortogonal karena himpunan kolom-kolomnya ortogonal.

## Hint

Check the definition of an orthogonal matrix: pairwise orthogonal columns are not enough. What must each column have?

## Solution

Salah (false). It is true that the columns of the zero matrix are pairwise orthogonal, since the dot product of any two of them is $0$. But a matrix is called orthogonal when its columns form an orthonormal set, that is, when
$$Q^T Q = I.$$
The columns of the zero matrix all have norm $0$, not $1$, so $Q^T Q$ is the zero matrix, not $I$. Equivalently, the zero matrix is not invertible, while every orthogonal matrix is. Pairwise orthogonality alone does not make a matrix orthogonal.