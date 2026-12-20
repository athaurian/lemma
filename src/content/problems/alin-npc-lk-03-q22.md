---
id: "alin-npc-lk-03-q22"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 22
question_label: "C2"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 7)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2024／2025 Genap/Solusi LK3.pdf (p. 4)"
has_diagram: false
has_illegible: false
---

## Problem

Diketahui bahwa $\det(AC) = \det(BC)$ dan $\det(C) = 5$, maka $\det(A) = \det(B)$.

## Hint

Factor both determinants and use that $\det(C) = 5$ is not zero.

## Solution

**BENAR.** By multiplicativity, $\det(AC) = \det(A)\det(C)$ and $\det(BC) = \det(B)\det(C)$. The hypothesis gives $\det(A)\det(C) = \det(B)\det(C)$, and since $\det(C) = 5 \neq 0$ both sides can be divided by it, leaving $\det(A) = \det(B)$. The condition $\det(C) \neq 0$ is essential. With $\det(C) = 0$ the conclusion can fail. Take $C$ to be the zero matrix while $A = I$ and $B = 2I$.

## Rubric Notes

From the official answer key (Solusi LK3.pdf, Genap 2024/2025, item 2, 6 poin), verbatim. The rubric's version uses $\det(C) = 2$, this problem prints $\det(C) = 5$:

> Recall konsep: $\det(AB) = \det(A)\det(B)$,
>
> maka $\det(AC) = \det(BC)$ berarti $\det(A)\det(C) = \det(B)\det(C)$ dan karena diketahui nilai $\det(C) = 2$ (tidak nol) maka dapat disimpulkan bahwa $\det(A) = \det(B)$
