---
id: "alin-npc-lk-02-q15"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 15
question_label: "C7"
points: 3
language: "id"
topics:
  - "vector-spaces"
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
audit_notes:
  - "D[a,b] is read as the set of functions differentiable on the interval [a,b]."
---

## Problem

$D[1,2]$ merupakan subruang dari $D[0,3]$

## Hint

For a subspace the underlying set must first be a subset. Differentiability on a larger interval is the stronger requirement.

## Solution

Salah (False). Reading $D[a,b]$ as the set of functions differentiable on the interval $[a,b]$, differentiability on $[0,3]$ implies differentiability on the smaller interval $[1,2]$, so
$$D[0,3] \subseteq D[1,2],$$
which is the opposite inclusion to the one claimed. Moreover $D[1,2]$ is not contained in $D[0,3]$: $f(x) = |x|$ is differentiable on $[1,2]$ but not at $0 \in [0,3]$. Since a subspace must be a subset of the ambient space, $D[1,2]$ is not a subspace of $D[0,3]$.
