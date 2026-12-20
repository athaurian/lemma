---
id: "alin-npc-lk-05-q06"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 6
question_label: "A6"
language: "id"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Sebutkan dan buktikan 4 ruang vektor yang isomorfis dengan $\mathbb{R}^{7}$!

## Hint

Two finite-dimensional vector spaces over $\mathbb{R}$ are isomorphic exactly when they have the same dimension. Find four familiar spaces of dimension 7 and give an explicit isomorphism for each.

## Solution

A useful fact: if $V$ is a real vector space of dimension $n$ with basis $\mathcal{B}$, then the coordinate map $[\cdot]_{\mathcal{B}}: V \to \mathbb{R}^{n}$ is linear and bijective, hence an isomorphism. So it is enough to exhibit four spaces of dimension 7 together with their coordinate maps.

1. **$P_{6}$**, the polynomials of degree at most 6. The set $\{1, x, x^{2}, \ldots, x^{6}\}$ is a basis, so $\dim P_{6} = 7$, and the map $\varphi(a_{0} + a_{1}x + \cdots + a_{6}x^{6}) = (a_{0}, a_{1}, \ldots, a_{6})$ is linear and bijective, with inverse $(a_{0}, \ldots, a_{6}) \mapsto a_{0} + a_{1}x + \cdots + a_{6}x^{6}$.
2. **$M_{1 \times 7}$**, the $1 \times 7$ matrices. The map $\varphi\left(\begin{bmatrix} a_{1} & \cdots & a_{7} \end{bmatrix}\right) = (a_{1}, \ldots, a_{7})$ is linear and bijective.
3. **$M_{7 \times 1}$**, the $7 \times 1$ column vectors. The map $\varphi\left(\begin{bmatrix} a_{1} \\ \vdots \\ a_{7} \end{bmatrix}\right) = (a_{1}, \ldots, a_{7})$ is linear and bijective.
4. **$D_{7}$**, the subspace of $M_{7 \times 7}$ consisting of diagonal matrices. The matrices $E_{11}, \ldots, E_{77}$ form a basis, so $\dim D_{7} = 7$, and the map $\varphi(\operatorname{diag}(d_{1}, \ldots, d_{7})) = (d_{1}, \ldots, d_{7})$ is linear and bijective.

Each $\varphi$ is a coordinate map relative to a basis. It preserves sums and scalar multiples because coordinates of $u + w$ and $ku$ are the sums and multiples of the coordinates of $u$ and $w$, and it is bijective because every tuple of coordinates determines exactly one vector. Hence $P_{6} \cong M_{1 \times 7} \cong M_{7 \times 1} \cong D_{7} \cong \mathbb{R}^{7}$.
