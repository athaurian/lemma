---
id: "alin-npc-lk-05-q09"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 9
question_label: "A9"
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (pp. 2-3)"
rubric_files: []
has_diagram: false
---

## Problem

Lengkapi tabel berikut ini!

| Operator linear di $\mathbb{R}^{2}$ | Gambar secara geometris | Matriks standar | Nilai & vektor eigen | Range, Kernel, Rank, Nulitas |
| --- | --- | --- | --- | --- |
| Proyeksi pada sumbu-$x$<br>Rumus: | | | | |
| Proyeksi pada sumbu-$y$<br>Rumus: | | | | |
| Pencerminan terhadap sumbu-$x$<br>Rumus: | | | | |
| Pencerminan terhadap garis $y = x$<br>Rumus: | | | | |
| Rotasi sejauh $a$ berlawanan arah dengan jarum jam<br>Rumus: | | | | |
| Ekspansi (dilatasi atau kontraksi) ke arah sumbu-$y$<br>Rumus: | | | | |

## Hint

For each operator compute $T(e_{1})$ and $T(e_{2})$ to get the standard matrix, then use $Range = Coll([T])$, $Kernel = Null([T])$, and solve $\det([T] - \lambda I) = 0$ for the eigenvalues.

## Solution

For an operator $T(x,y)$, the standard matrix is $[T] = [T(e_{1})\ T(e_{2})]$ with $e_{1} = (1,0)$ and $e_{2} = (0,1)$. Below, $Range(T) = Coll([T])$, $Kernel(T) = Null([T])$, $Rank = \dim Range$ and $Nulitas = \dim Kernel$.

**1. Proyeksi pada sumbu-$x$**
- Rumus: $P_{x}(x,y) = (x,0)$.
- Gambar: every point moves vertically onto its shadow on the x-axis.
- Matriks standar: $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$.
- Nilai & vektor eigen: $\lambda = 1$ with eigenvector $(1,0)$, and $\lambda = 0$ with eigenvector $(0,1)$.
- $Range = \operatorname{span}\{(1,0)\}$ (the x-axis), $Kernel = \operatorname{span}\{(0,1)\}$ (the y-axis), $Rank = 1$, $Nulitas = 1$.

**2. Proyeksi pada sumbu-$y$**
- Rumus: $P_{y}(x,y) = (0,y)$.
- Gambar: every point moves horizontally onto its shadow on the y-axis.
- Matriks standar: $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$.
- Nilai & vektor eigen: $\lambda = 1$ with $(0,1)$, and $\lambda = 0$ with $(1,0)$.
- $Range = \operatorname{span}\{(0,1)\}$ (the y-axis), $Kernel = \operatorname{span}\{(1,0)\}$ (the x-axis), $Rank = 1$, $Nulitas = 1$.

**3. Pencerminan terhadap sumbu-$x$**
- Rumus: $R_{x}(x,y) = (x,-y)$.
- Gambar: each point is reflected across the x-axis, so $(x,y)$ and $(x,-y)$ are swapped.
- Matriks standar: $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.
- Nilai & vektor eigen: $\lambda = 1$ with $(1,0)$ (points on the mirror line), $\lambda = -1$ with $(0,1)$.
- $Range = \mathbb{R}^{2}$, $Kernel = \{(0,0)\}$, $Rank = 2$, $Nulitas = 0$.

**4. Pencerminan terhadap garis $y = x$**
- Rumus: $R_{y=x}(x,y) = (y,x)$.
- Gambar: each point is reflected across the line $y = x$, which swaps the coordinates.
- Matriks standar: $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$.
- Nilai & vektor eigen: $\lambda = 1$ with $(1,1)$ (on the line), $\lambda = -1$ with $(1,-1)$ (perpendicular to it).
- $Range = \mathbb{R}^{2}$, $Kernel = \{(0,0)\}$, $Rank = 2$, $Nulitas = 0$.

**5. Rotasi sejauh $a$ berlawanan arah dengan jarum jam**
- Rumus: $R_{a}(x,y) = (x\cos a - y\sin a,\ x\sin a + y\cos a)$.
- Gambar: every point rotates around the origin by the angle $a$, preserving lengths and angles.
- Matriks standar: $\begin{bmatrix} \cos a & -\sin a \\ \sin a & \cos a \end{bmatrix}$.
- Nilai & vektor eigen: the characteristic polynomial is $\lambda^{2} - 2\cos(a)\lambda + 1$, with complex roots $\lambda = e^{\pm ia}$. For $\sin a \neq 0$ there is no real eigenvalue. Special cases: for $a = 0$ every vector is an eigenvector with $\lambda = 1$, and for $a = \pi$ every vector is an eigenvector with $\lambda = -1$.
- $Range = \mathbb{R}^{2}$, $Kernel = \{(0,0)\}$, $Rank = 2$, $Nulitas = 0$ (the matrix has $\det = 1 \neq 0$ for every $a$).

**6. Ekspansi (dilatasi atau kontraksi) ke arah sumbu-$y$**
- Rumus: $E_{k}(x,y) = (x, ky)$ with a factor $k > 0$ ($k > 1$ dilation, $0 < k < 1$ contraction).
- Gambar: points are stretched or compressed vertically by the factor $k$, while the x-coordinate stays fixed.
- Matriks standar: $\begin{bmatrix} 1 & 0 \\ 0 & k \end{bmatrix}$.
- Nilai & vektor eigen: $\lambda = 1$ with $(1,0)$, and $\lambda = k$ with $(0,1)$. For $k = 1$ the operator is the identity.
- $Range = \mathbb{R}^{2}$, $Kernel = \{(0,0)\}$, $Rank = 2$, $Nulitas = 0$ for every $k > 0$. If $k = 0$ were allowed, the operator would become the projection onto the x-axis, with $Range$ the x-axis, $Kernel$ the y-axis, $Rank = 1$ and $Nulitas = 1$.
