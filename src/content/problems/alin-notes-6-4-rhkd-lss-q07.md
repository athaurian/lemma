---
id: "alin-notes-6-4-rhkd-lss-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.4 Ruang Hasil Kali Dalam (Kuadrat Terkecil)"
paper_slug: "alin-notes-6-4-rhkd-lss"
question_number: 7
question_label: "Post-test"
points: null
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
correct_choice:
  - "SALAH"
  - "BENAR"
  - "SALAH"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/6.4 RHKD LSS.pdf (p. 29)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan pernyataan berikut benar/salah.

1. Penyelesaian kuadrat terkecil dari $Ax = b$ adalah $(A^T A)^{-1}A^T b = A^{-1}b$
2. Diketahui bahwa $\lVert a + b \rVert^2 = \lVert a \rVert^2 + \lVert b \rVert^2$, maka $a$ dan $b$ orthogonal.
3. Spl yang konsisten tidak memiliki penyelesaian kuadrat terkecil.

## Hint

Test each statement against the definition: a least squares solution minimizes $\lVert Ax - b \rVert$, and it coincides with the exact solution whenever the system is consistent.

## Solution

1. **Salah.** The formula $(A^T A)^{-1} A^T b$ applies only when $A$ has linearly independent columns, and $A^{-1} b$ exists only when $A$ is invertible. For a matrix with more rows than columns, $A^{-1}$ does not exist, yet the least squares solution does.

2. **Benar.** Expanding, $\lVert a + b \rVert^2 = \langle a + b, a + b \rangle = \lVert a \rVert^2 + 2\langle a, b \rangle + \lVert b \rVert^2$. Equality with $\lVert a \rVert^2 + \lVert b \rVert^2$ forces $\langle a, b \rangle = 0$, which means the vectors are orthogonal.

3. **Salah.** If $Ax = b$ is consistent, an exact solution has residual $0$, the minimum of $\lVert Ax - b \rVert$, so it is a least squares solution.