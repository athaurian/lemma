---
id: "alin-npc-lk-04-q19"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-gasal"
question_number: 19
question_label: "B4"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK4 (tidak wajib dikumpulkan)/LK04_VektorRVU_Rev01_Okt2025.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jelaskan metode untuk menentukan sudut antara dua vektor pada $\mathbb{R}^{2}$. Bagaimana pengaruh besar sudut antara kedua vektor tersebut terhadap nilai hasil kali titiknya?

## Hint

Solve $\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\|\mathbf{v}\|\cos\theta$ for $\theta$, then examine $\cos\theta$ on $[0,\pi]$.

## Solution

For nonzero $\mathbf{u}, \mathbf{v} \in \mathbb{R}^{2}$, use

$$\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\|\mathbf{v}\|\cos\theta \quad \Longrightarrow \quad \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{\|\mathbf{u}\|\|\mathbf{v}\|} = \frac{u_1v_1 + u_2v_2}{\sqrt{u_1^{2} + u_2^{2}}\sqrt{v_1^{2} + v_2^{2}}}.$$

Then $\theta = \arccos\left(\dfrac{\mathbf{u} \cdot \mathbf{v}}{\|\mathbf{u}\|\|\mathbf{v}\|}\right)$ with $0 \le \theta \le \pi$.

**Influence of the angle on the dot product.** For fixed lengths,

$$\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\|\mathbf{v}\|\cos\theta,$$

and $\cos\theta$ decreases from $1$ to $-1$ as $\theta$ increases from $0$ to $\pi$. Hence:

- $\theta = 0$ (same direction): the dot product is maximal, $\|\mathbf{u}\|\|\mathbf{v}\|$.
- $0 < \theta < \pi/2$ (acute): the dot product is positive.
- $\theta = \pi/2$ (perpendicular): the dot product is zero.
- $\pi/2 < \theta < \pi$ (obtuse): the dot product is negative.
- $\theta = \pi$ (opposite direction): the dot product is minimal, $-\|\mathbf{u}\|\|\mathbf{v}\|$.

So a larger angle always gives a smaller (or equal) dot product, and the sign of the dot product tells whether the angle is acute, right, or obtuse.
