---
id: "alin-ik22-lk-05-q15"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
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
question_number: 15
question_label: "B.4"
correct_choice: "SALAH"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 7)"
---

## Problem

Setiap himpunan yang ortogonal pasti bebas linier.

## Hint

Remember that the zero vector is orthogonal to everything. Then recall the standard proof for nonzero vectors.

## Solution

Salah (false) as stated. The set $\{0\}$ is orthogonal, because $\langle 0, 0 \rangle = 0$, but it is linearly dependent, since $1 \cdot 0 = 0$ with a nonzero coefficient.

The statement becomes true when the zero vector is excluded: every orthogonal set of nonzero vectors is linearly independent. Suppose $\{v_1, \dots, v_k\}$ is orthogonal with all $v_i \neq 0$ and $c_1v_1 + \dots + c_kv_k = 0$. Taking the inner product with $v_j$ gives
$$c_j\langle v_j, v_j \rangle = 0.$$
Since $v_j \neq 0$, positive definiteness gives $\langle v_j, v_j \rangle > 0$, so $c_j = 0$. This holds for every $j$, hence the set is linearly independent. Without the nonzero condition the statement fails.