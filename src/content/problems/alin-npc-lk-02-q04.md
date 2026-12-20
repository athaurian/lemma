---
id: "alin-npc-lk-02-q04"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 4
question_label: "B4"
points: 4
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Jawablah pertanyaan-pertanyaan di bawah ini!

a. (1 poin) Jelaskan secara singkat apa itu vektor!
Diberikan dua vektor u dan v di ruang vektor Euclidean $R^{3}$.
b. (1.5 poin) Apa syarat agar dua vektor tersebut saling sejajar?
c. (1.5 poin) Bagaimana syarat agar kedua vektor tersebut saling tegak lurus? Jelaskan!

## Hint

Recall that a vector has both magnitude and direction. Two vectors are parallel when one is a scalar multiple of the other, and perpendicular when their dot product vanishes.

## Solution

a. A vector is an element of a vector space. In $\mathbb{R}^3$ it is an ordered triple of real numbers, drawn geometrically as an arrow with a magnitude (length) and a direction. Vectors can be added and multiplied by scalars.

b. Two vectors $u, v \in \mathbb{R}^3$ are parallel (sejajar) when one is a scalar multiple of the other, that is $u = k v$ for some $k \in \mathbb{R}$ (or $v = k u$). Equivalently, their cross product is the zero vector, $u \times v = 0$, and for nonzero vectors the angle between them is $0$ or $\pi$. The zero vector is parallel to every vector.

c. They are perpendicular (tegak lurus / orthogonal) when their dot product is zero:
$$u \cdot v = u_1 v_1 + u_2 v_2 + u_3 v_3 = 0.$$
This is equivalent to $\|u + v\|^2 = \|u\|^2 + \|v\|^2$ (the Pythagorean relation) and, for nonzero vectors, to the angle between them being $\pi/2$. The zero vector is orthogonal to every vector.
