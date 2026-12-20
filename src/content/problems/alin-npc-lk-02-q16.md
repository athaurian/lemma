---
id: "alin-npc-lk-02-q16"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 16
question_label: "C8"
points: 3
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Himpunan semua vektor yang sejajar dengan sumbu-$x$ di $R^{3}$ merupakan subruang dari $R^{3}$.

## Hint

A vector parallel to the $x$-axis has the form $(t,0,0)$. Check the three subspace conditions.

## Solution

Benar (True). The set is
$$S = \{(t, 0, 0) : t \in \mathbb{R}\} = \operatorname{span}\{(1,0,0)\}.$$
- It contains the zero vector $0$ (take $t = 0$).
- Closed under addition: $(t,0,0) + (s,0,0) = (t+s,0,0) \in S$.
- Closed under scalar multiplication: $k(t,0,0) = (kt,0,0) \in S$.

Hence $S$ is a subspace of $\mathbb{R}^3$, in fact the $x$-axis through the origin.
