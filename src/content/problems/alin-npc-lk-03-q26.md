---
id: "alin-npc-lk-03-q26"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 26
question_label: "C6"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $A$ mempunyai invers, maka $\operatorname{adj}(A)$ juga mempunyai invers.

## Hint

Use the identity $A\,\operatorname{adj}(A) = \det(A)\,I$.

## Solution

**BENAR.** The adjugate satisfies $A\,\operatorname{adj}(A) = \det(A)\,I_n$. If $A$ is invertible, then $\det(A) \neq 0$, and dividing gives $\operatorname{adj}(A) = \det(A)\,A^{-1}$. Hence $\operatorname{adj}(A)$ is a nonzero scalar times an invertible matrix, so it is invertible, with inverse $\frac{1}{\det(A)}A$. In terms of determinants, $\det(\operatorname{adj}(A)) = \det(A)^{n-1} \neq 0$.
