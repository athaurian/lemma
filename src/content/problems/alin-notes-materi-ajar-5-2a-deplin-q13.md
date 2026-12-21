---
id: "alin-notes-materi-ajar-5-2a-deplin-q13"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 13
question_label: "3 vektor di R3"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 30)"
rubric_files: []
has_diagram: false
---

## Problem

3 vektor di $R^3$

Berikan contoh himpunan terdiri atas 3 vektor di $R^3$
a. yang bebas linear
b. yang bergantung linear

## Hint

In $\mathbb{R}^3$ three vectors can go either way, so the choice decides: a nonzero determinant for independence, a visible linear relation for dependence.

## Solution

a. The standard basis
$$S_1 = \{(1, 0, 0), (0, 1, 0), (0, 0, 1)\}$$
is independent: $k_1(1,0,0) + k_2(0,1,0) + k_3(0,0,1) = (k_1, k_2, k_3) = (0,0,0)$ forces $k_1 = k_2 = k_3 = 0$. Its coordinate matrix has determinant $1 \neq 0$.

b. For example,
$$S_2 = \{(1, 0, 0), (0, 1, 0), (1, 1, 0)\}.$$
It is dependent because $(1,1,0) = (1,0,0) + (0,1,0)$, so $1(1,0,0) + 1(0,1,0) - 1(1,1,0) = (0,0,0)$ is a nontrivial combination. The coordinate matrix has the third column equal to the sum of the first two, so its determinant is $0$.
