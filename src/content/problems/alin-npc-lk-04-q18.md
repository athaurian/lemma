---
id: "alin-npc-lk-04-q18"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-gasal"
question_number: 18
question_label: "B3"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK4 (tidak wajib dikumpulkan)/LK04_VektorRVU_Rev01_Okt2025.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Terdapat dua metode untuk menentukan hasil kali titik antara dua vektor pada $\mathbb{R}^{2}$. Tuliskan kedua metode tersebut, lalu sebutkan dan jelaskan sifat-sifat dari hasil kali titik.

## Hint

One method uses components, the other uses lengths and the angle. Recall the properties that make the dot product bilinear and positive definite.

## Solution

For $\mathbf{u} = (u_1,u_2)$ and $\mathbf{v} = (v_1,v_2)$ in $\mathbb{R}^{2}$, the two methods are:

**1. Algebraic (component) method.**

$$\mathbf{u} \cdot \mathbf{v} = u_1v_1 + u_2v_2.$$

**2. Geometric method.** If $\theta$ is the angle between $\mathbf{u}$ and $\mathbf{v}$, then

$$\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\|\mathbf{v}\|\cos\theta.$$

Equating the two gives the standard formula $\cos\theta = \dfrac{u_1v_1 + u_2v_2}{\|\mathbf{u}\|\|\mathbf{v}\|}$.

**Properties of the dot product.**

- **Commutative:** $\mathbf{u} \cdot \mathbf{v} = \mathbf{v} \cdot \mathbf{u}$, because $u_1v_1 + u_2v_2 = v_1u_1 + v_2u_2$.
- **Distributive over vector addition:** $\mathbf{u} \cdot (\mathbf{v} + \mathbf{w}) = \mathbf{u} \cdot \mathbf{v} + \mathbf{u} \cdot \mathbf{w}$, by expanding components.
- **Homogeneous (compatible with scalar multiplication):** $(k\mathbf{u}) \cdot \mathbf{v} = k(\mathbf{u} \cdot \mathbf{v}) = \mathbf{u} \cdot (k\mathbf{v})$ for every scalar $k$.
- **Positive definite:** $\mathbf{u} \cdot \mathbf{u} = u_1^{2} + u_2^{2} = \|\mathbf{u}\|^{2} \ge 0$, and $\mathbf{u} \cdot \mathbf{u} = 0$ if and only if $\mathbf{u} = \mathbf{0}$.

Consequences: $\mathbf{u} \cdot \mathbf{0} = 0$, and two nonzero vectors are orthogonal exactly when their dot product is zero.
