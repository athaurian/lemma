---
id: "alin-uts-2024-q25"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 25
question_label: "25"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Benar"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 65-66)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Benar/Salah) Himpunan semua vektor pada ruang yang sejajar dengan sumbu-x merupakan subruang dari $R^3$

## Hint

Describe the set explicitly: a vector parallel to the $x$-axis has the form $(t, 0, 0)$. Check the three subspace conditions.

## Solution

**Benar.**

A vector in $R^3$ parallel to the $x$-axis is a scalar multiple of $(1,0,0)$, so the set is
$$W = \{(t,0,0) : t \in \mathbb{R}\} = \operatorname{span}\{(1,0,0)\}.$$
It suffices to check the three subspace conditions (the remaining vector-space axioms are inherited from $R^3$):

1. $(0,0,0) \in W$ (take $t = 0$).
2. If $(t,0,0), (u,0,0) \in W$, then $(t,0,0) + (u,0,0) = (t+u,0,0) \in W$.
3. If $(t,0,0) \in W$ and $k \in \mathbb{R}$, then $k(t,0,0) = (kt,0,0) \in W$.

So $W$ is a subspace (the $x$-axis, of dimension 1).