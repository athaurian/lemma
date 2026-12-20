---
id: "alin-npc-lk-06-q14"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 14
question_label: "C8"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-06-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ dapat didiagonalkan dan mempunyai inverse, maka $A^{-1}$ juga dapat didiagonalkan.

## Hint

Write $A = PDP^{-1}$ and invert both sides.

## Solution

**BENAR.** If $A$ is diagonalizable, then $A = PDP^{-1}$ with $D$ diagonal. If $A$ is also invertible, then $\det(A) = \det(D) \neq 0$, so every diagonal entry of $D$ is nonzero and $D^{-1}$ is again diagonal. Then

$$A^{-1} = (PDP^{-1})^{-1} = P D^{-1} P^{-1},$$

which is a diagonalization of $A^{-1}$ with the same $P$ and the diagonal matrix $D^{-1}$. Hence $A^{-1}$ is diagonalizable.
