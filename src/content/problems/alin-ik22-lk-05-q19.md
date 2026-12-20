---
id: "alin-ik22-lk-05-q19"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 19
question_label: "B.8"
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

Jika sistem persamaan linear $Ax = b$ konsisten, maka sistem linear tersebut tidak mempunyai solusi kuadrat terkecil.

## Hint

A least squares solution minimizes the distance $\|Ax - b\|$. What is the smallest possible distance when $b$ is in the column space of $A$?

## Solution

Salah (false). If the system is consistent, some $x$ satisfies $Ax = b$ exactly, so its residual is
$$b - Ax = 0, \qquad \|Ax - b\| = 0.$$
A norm is never negative, so this $x$ minimizes $\|Ax - b\|$ and is therefore a least squares solution. In fact, when $Ax = b$ is consistent, the least squares solutions are exactly the exact solutions of the system. A consistent system always has at least one least squares solution, not none.