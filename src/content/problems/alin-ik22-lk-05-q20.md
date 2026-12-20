---
id: "alin-ik22-lk-05-q20"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 20
question_label: "B.9"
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

Jika $A^T A$ mempunyai invers, maka solusi kuadrat terkecil dari sistem persamaan linear $Ax = b$ adalah $A^{-1}b$.

## Hint

Write the least squares solution from the normal equations. Also ask when $A^{-1}$ exists at all.

## Solution

Salah (false). If $A^T A$ is invertible, the least squares solution is
$$\hat{x} = (A^T A)^{-1} A^T b,$$
which is generally not $A^{-1}b$. The expression $A^{-1}b$ requires $A$ itself to be invertible, and $A$ need not even be square. The matrix $A^T A$ can be invertible while $A$ is not.

For example, with
$$A = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \qquad b = \begin{bmatrix} 1 \\ 1 \end{bmatrix},$$
$A^T A = [1]$ is invertible and the least squares solution is $\hat{x} = 1$. But $A^{-1}$ does not exist, since $A$ is $2 \times 1$.

The formula $A^{-1}b$ is correct only in the special case where $A$ is square and invertible. Then
$$(A^T A)^{-1} A^T = A^{-1} A^{-T} A^T = A^{-1}.$$