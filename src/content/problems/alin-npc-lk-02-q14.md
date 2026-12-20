---
id: "alin-npc-lk-02-q14"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 14
question_label: "C6"
points: 3
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan vektor $u$ dan $v$ di ruang vektor euclidean, jika $u \cdot v = u \cdot w$, maka $v = w$.

## Hint

Rewrite the hypothesis as $u \cdot (v - w) = 0$ and ask what that really says about $v - w$.

## Solution

Salah (False). The hypothesis only says $u \cdot (v - w) = 0$, that is $v - w$ is orthogonal to $u$. It does not force $v - w = 0$ unless $u$ is nonzero and we also know more.

Counterexample with $u \neq 0$:
$$u = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad v = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad w = \begin{bmatrix} 0 \\ 2 \end{bmatrix}.$$
Then $u \cdot v = 0 = u \cdot w$, but $v \neq w$. An even simpler counterexample is $u = 0$: then $u \cdot v = u \cdot w$ for every pair $v, w$.
