---
id: "alin-npc-lk-03-q13"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 13
question_label: "C7"
points: 3
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/LK/LK3/LK3_RVURHKD_Rev02_April2026.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Matriks nol ortogonal karena himpunan kolom-kolomnya ortogonal.

## Hint

Distinguish an orthogonal set of vectors from an orthogonal matrix. What condition on $A^T A$ defines the latter?

## Solution

**SALAH.** It is true that the columns of the zero matrix form an orthogonal set, since every pairwise dot product is $0$. But an orthogonal matrix requires orthonormal columns, that is, $A^T A = I$. For the zero matrix $A^T A = 0 \neq I$, and every column has norm $0$, so the zero matrix is not orthogonal. The statement confuses an orthogonal set of vectors with an orthogonal matrix.
