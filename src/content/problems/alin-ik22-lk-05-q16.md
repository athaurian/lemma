---
id: "alin-ik22-lk-05-q16"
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
question_number: 16
question_label: "B.5"
correct_choice: "SALAH"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 7)"
---

## Problem

Setiap himpunan yang bebas linier pasti ortogonal.

## Hint

Linear independence says no vector is a combination of the others. Orthogonality is a metric condition. Find two independent vectors that are not perpendicular.

## Solution

Salah (false). In $\mathbb{R}^2$ the set $\{(1,0), (1,1)\}$ is linearly independent, since
$$\det\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = 1 \neq 0,$$
but the two vectors are not orthogonal, because $(1,0) \cdot (1,1) = 1 \neq 0$. Linear independence is a weaker condition than orthogonality: the implication holds only in the other direction, for orthogonal sets of nonzero vectors.