---
id: "alin-ik22-lk-05-q14"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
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
verification: "self-derived"
verification_script: null
rubric_files: []
has_diagram: false
audit_notes:
  - "Part B of the source numbers its statements 1, 3, 4, 5, 6, 7, 8, 9. Item 2 is absent from the source."
question_number: 14
question_label: "B.3"
correct_choice: "BENAR"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 7)"
---

## Problem

Dengan fungsi hasil kali dalam yang berbeda-beda, panjang vektor $0$ adalah $0$.

## Hint

Use positive definiteness: the inner product of a vector with itself is zero exactly for the zero vector.

## Solution

Benar (true). For any inner product,
$$\|0\| = \sqrt{\langle 0, 0 \rangle}.$$
Since $0 = 0 \cdot 0$, linearity gives $\langle 0, 0 \rangle = 0 \cdot \langle 0, 0 \rangle = 0$, and positive definiteness also says directly that $\langle v, v \rangle = 0$ only for $v = 0$. Hence $\|0\| = \sqrt{0} = 0$ for every choice of inner product. Different inner products do change the lengths of nonzero vectors, but never the length of the zero vector.