---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 10
question_label: "Latihan"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 26)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan

a. Tulislah syarat transformasi linear dari Ruang Euclid $\mathbb{R}^n$ ke $\mathbb{R}^m$

b. $T: \mathbb{R}^4 \to \mathbb{R}^7$, maka $[T]$ berordo $4 \times 7$ (B/S)

c. Berikan masing-masing satu contoh TL dan fungsi dari ruang vektor ke ruang vektor yang bukan TL

## Hint

For (a) recall the two defining properties, for (b) remember which dimension gives the columns, and for (c) pick one map of the form $Ax$ and one with a nonlinear component.

## Solution

a. $T: \mathbb{R}^n \to \mathbb{R}^m$ is linear if and only if

$$T(u + v) = T(u) + T(v) \quad \text{dan} \quad T(ku) = kT(u)$$

for all $u, v \in \mathbb{R}^n$ and all $k \in \mathbb{R}$. Equivalently, $T(0) = 0$ and $T(x) = Ax$ for some $m \times n$ matrix $A$.

b. Salah (S). The standard matrix of $T: \mathbb{R}^4 \to \mathbb{R}^7$ has $7$ rows and $4$ columns, so its order is $7 \times 4$, not $4 \times 7$. The number of columns equals the dimension of the domain.

c. Contoh TL: $T: \mathbb{R}^2 \to \mathbb{R}^2$ with $T(x, y) = (x + 2y, 3x - y)$, whose standard matrix is $\begin{bmatrix} 1 & 2 \\ 3 & -1 \end{bmatrix}$.

Contoh bukan TL: $T: \mathbb{R}^2 \to \mathbb{R}^2$ with $T(x, y) = (x^2, y)$, because $T(2, 0) = (4, 0) \neq 2T(1, 0) = (2, 0)$.
