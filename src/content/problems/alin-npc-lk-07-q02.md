---
id: "alin-npc-lk-07-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-07"
question_number: 2
question_label: "2"
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-07-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK7 (tidak wajib dikumpulkan)/LK07_TL_Des2025.pdf (pp. 3-4)"
has_diagram: false
---

## Problem

2. Bagaimana interpretasi nilai eigen dan vektor eigen dari matriks transformasi linear pada ruang $\mathbb{R}^{2}$? Jawablah dengan melengkapi tabel berikut ini:

| Operator Linear | Rumus | Matriks Standar | Nilai dan Vektor Eigen | Range, Kernel, Rank, dan Nulitas |
| --- | --- | --- | --- | --- |
| Proyeksi pada sumbu-$x$ | | | | |
| Pencerminan terhadap garis $y = x$ | | | | |
| Rotasi sejauh $\theta$ berlawanan arah jarum jam | | | | |
| Ekspansi ke arah sumbu-$y$ | | | | |
| Shear sebesar $k$ searah sumbu-$y$ | | | | |

## Hint

Each operator is linear, so its standard matrix has the images of $e_{1}$ and $e_{2}$ as columns. Once the matrix is known, the eigenvalues come from $\det(\lambda I - A) = 0$, the eigenspaces from $(\lambda I - A)x = 0$, and the range, kernel, rank and nullity from the columns and the rank-nullity theorem.

## Solution

**Proyeksi pada sumbu-$x$.**

- Rumus: $(x,y) \mapsto (x,0)$.
- Matriks standar: $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$.
- Nilai dan vektor eigen: $\lambda = 1$ dengan vektor eigen $(1,0)$ (setiap vektor pada sumbu-$x$), dan $\lambda = 0$ dengan vektor eigen $(0,1)$ (setiap vektor tak nol pada sumbu-$y$).
- Range, kernel, rank, nulitas: $\operatorname{Range}(T)$ is the $x$-axis, $\operatorname{Kernel}(T)$ is the $y$-axis, $\operatorname{rank} = 1$, $\operatorname{nulitas} = 1$.

**Pencerminan terhadap garis $y = x$.**

- Rumus: $(x,y) \mapsto (y,x)$.
- Matriks standar: $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$.
- Nilai dan vektor eigen: $\lambda = 1$ dengan vektor eigen $(1,1)$ (garis cermin, vektor tetap), dan $\lambda = -1$ dengan vektor eigen $(1,-1)$ (vektor yang dibalik arahnya).
- Range, kernel, rank, nulitas: $\operatorname{Range}(T) = \mathbb{R}^{2}$, $\operatorname{Kernel}(T) = \{\mathbf{0}\}$, $\operatorname{rank} = 2$, $\operatorname{nulitas} = 0$.

**Rotasi sejauh $\theta$ berlawanan arah jarum jam.**

- Rumus: $(x,y) \mapsto (x\cos\theta - y\sin\theta,\ x\sin\theta + y\cos\theta)$.
- Matriks standar: $A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$.
- Nilai dan vektor eigen: over $\mathbb{R}$ there is no eigenvalue when $\sin\theta \neq 0$, because the characteristic polynomial $\lambda^{2} - 2\cos\theta\,\lambda + 1$ has discriminant $4\cos^{2}\theta - 4 = -4\sin^{2}\theta < 0$. Over $\mathbb{C}$ the eigenvalues are $\lambda = e^{\pm i\theta} = \cos\theta \pm i\sin\theta$, with eigenvectors $(1, \mp i)$. For $\theta = 0$ (identity) $\lambda = 1$ and every nonzero vector is an eigenvector, and for $\theta = \pi$ (half turn) $\lambda = -1$ and every nonzero vector is an eigenvector.
- Range, kernel, rank, nulitas: $\operatorname{Range}(T) = \mathbb{R}^{2}$, $\operatorname{Kernel}(T) = \{\mathbf{0}\}$, $\operatorname{rank} = 2$, $\operatorname{nulitas} = 0$.

**Ekspansi ke arah sumbu-$y$** (scale factor $k > 1$).

- Rumus: $(x,y) \mapsto (x, ky)$.
- Matriks standar: $A = \begin{bmatrix} 1 & 0 \\ 0 & k \end{bmatrix}$.
- Nilai dan vektor eigen: $\lambda = 1$ dengan vektor eigen $(1,0)$ (sumbu-$x$ tetap), dan $\lambda = k$ dengan vektor eigen $(0,1)$ (sumbu-$y$ direntangkan).
- Range, kernel, rank, nulitas: $\operatorname{Range}(T) = \mathbb{R}^{2}$, $\operatorname{Kernel}(T) = \{\mathbf{0}\}$, $\operatorname{rank} = 2$, $\operatorname{nulitas} = 0$.

**Shear sebesar $k$ searah sumbu-$y$.**

- Rumus: $(x,y) \mapsto (x + ky, y)$.
- Matriks standar: $A = \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$.
- Nilai dan vektor eigen: the only eigenvalue is $\lambda = 1$ (double root of $(\lambda-1)^{2} = 0$), with eigenspace $\operatorname{span}\{(1,0)\}$ of dimension $1$. The geometric multiplicity is smaller than the algebraic multiplicity when $k \neq 0$.
- Range, kernel, rank, nulitas: $\operatorname{Range}(T) = \mathbb{R}^{2}$, $\operatorname{Kernel}(T) = \{\mathbf{0}\}$, $\operatorname{rank} = 2$, $\operatorname{nulitas} = 0$.

