---
id: "alin-npc-lk-04-q16"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-gasal"
question_number: 16
question_label: "B1"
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

Apa syarat agar dua vektor $\mathbf{u}$ dan $\mathbf{v}$ di $\mathbb{R}^{3}$ saling sejajar? Selain itu, bagaimana syarat agar kedua vektor tersebut saling tegak lurus? Jelaskan!

## Hint

Parallel vectors are scalar multiples of each other, perpendicular vectors have zero dot product.

## Solution

Let $\mathbf{u} = (u_1,u_2,u_3)$ and $\mathbf{v} = (v_1,v_2,v_3)$.

**Parallel (sejajar).** Two vectors are parallel when one is a scalar multiple of the other, that is, when there is $k \in \mathbb{R}$ with

$$\mathbf{u} = k\mathbf{v} \quad \text{or} \quad \mathbf{v} = k\mathbf{u}.$$

Equivalently, their components are proportional, meaning each component of $\mathbf{u}$ is the same scalar multiple of the corresponding component of $\mathbf{v}$, or in vector form

$$\mathbf{u} \times \mathbf{v} = \mathbf{0}.$$

The zero vector is parallel to every vector, since $\mathbf{0} = 0\mathbf{v}$.

**Perpendicular (tegak lurus).** Two vectors are perpendicular when their dot product is zero:

$$\mathbf{u} \cdot \mathbf{v} = u_1v_1 + u_2v_2 + u_3v_3 = 0.$$

This follows from $\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\|\mathbf{v}\|\cos\theta$, which vanishes exactly when $\cos\theta = 0$, that is, when the angle between them is $\theta = \pi/2$. The zero vector is orthogonal to every vector.

For example, $(1,2,3)$ and $(2,4,6)$ are parallel, while $(1,2,3)$ and $(1,-2,1)$ are perpendicular because $1 - 4 + 3 = 0$.
