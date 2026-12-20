---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q12"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 12
question_label: "12"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 29-30)"
rubric_files: []
has_diagram: false
---

## Problem

Buktikan apakah $g(a,b,c,d,e) = (a,e)$ adalah transformasi linear

## Hint

Check additivity and homogeneity component by component. Only the first and fifth coordinates matter.

## Solution

Yes, $g$ is a linear transformation. Let $u$ and $v$ be vectors in $\mathbb{R}^5$ and let $k \in \mathbb{R}$:
$$u = (a_1, b_1, c_1, d_1, e_1), \qquad v = (a_2, b_2, c_2, d_2, e_2).$$

**Additivity.** Adding vectors works coordinate by coordinate, so the first coordinate of $u + v$ is $a_1 + a_2$ and the fifth is $e_1 + e_2$. Therefore
$$g(u + v) = (a_1 + a_2, e_1 + e_2) = (a_1, e_1) + (a_2, e_2) = g(u) + g(v).$$

**Homogeneity.** Scaling is coordinatewise:
$$ku = (ka_1, kb_1, kc_1, kd_1, ke_1),$$
so
$$g(ku) = (ka_1, ke_1) = k(a_1, e_1) = kg(u).$$

Both axioms are satisfied, so $g$ is linear. Its standard matrix is the $2 \times 5$ matrix whose rows are $e_1^T$ and $e_5^T$.