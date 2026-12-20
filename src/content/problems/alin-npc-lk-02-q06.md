---
id: "alin-npc-lk-02-q06"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 6
question_label: "B6"
points: 3
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Dalam ruang vektor Euclidean $R^{2}$, terdapat dua metode untuk menentukan hasil kali titik antara dua vektor. Tuliskan kedua metode tersebut, lalu sebutkan dan jelaskan sifat-sifat dari hasil kali titik!

## Hint

One formula uses the components of the vectors, the other uses their lengths and the angle between them. For the properties, test commutativity, distributivity, scaling and the sign of a vector dotted with itself.

## Solution

Two methods for $u = (u_1, u_2)$ and $v = (v_1, v_2)$ in $\mathbb{R}^2$:
1. Algebraic (component) method: $u \cdot v = u_1 v_1 + u_2 v_2$.
2. Geometric method: $u \cdot v = \|u\| \, \|v\| \cos\theta$, where $\theta$ is the angle between $u$ and $v$.

Properties of the dot product:
- Commutative: $u \cdot v = v \cdot u$, because the product of each pair of components is symmetric.
- Distributive over addition: $u \cdot (v + w) = u \cdot v + u \cdot w$, expanding $u_i(v_i + w_i)$ term by term.
- Homogeneous in each factor: $(ku) \cdot v = k(u \cdot v) = u \cdot (kv)$ for every $k \in \mathbb{R}$.
- Positive definite: $u \cdot u = u_1^2 + u_2^2 \ge 0$, with equality exactly when $u = 0$. In particular $\|u\| = \sqrt{u \cdot u}$.
- Cauchy-Schwarz: $|u \cdot v| \le \|u\| \, \|v\|$, with equality exactly when the vectors are parallel.
- Two vectors are orthogonal exactly when $u \cdot v = 0$, since $\cos\theta = 0$ then corresponds to $\theta = \pi/2$.
