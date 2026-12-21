---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 10
question_label: "Contoh 14"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 21)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 14: transformasi linear satu-satu

Tunjukkan bahwa rotasi, pencerminan, dan operator identitas adalah transformasi linear satu-satu, dan bahwa proyeksi ortogonal pada sumbu-$x$ bukan operator linear satu-satu.

## Hint

A linear map is one-to-one exactly when its kernel is $\{\mathbf{0}\}$. For operators on $\mathbb{R}^2$ you can also check whether the standard matrix is invertible.

## Solution

A linear transformation $T$ is one-to-one if and only if $\operatorname{Kernel}(T) = \{\mathbf{0}\}$.

- Rotasi. The rotation by $\theta$ has matrix $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ with $\det(R_\theta) = \cos^2\theta + \sin^2\theta = 1 \neq 0$. It is invertible, so its kernel is $\{\mathbf{0}\}$ and it is one-to-one.

- Pencerminan. Reflection across a line through the origin has an invertible matrix. For example, reflection across $y = x$ is $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ with determinant $-1 \neq 0$. Being an involution, it is its own inverse, so again the kernel is $\{\mathbf{0}\}$.

- Operator identitas. $T(\mathbf{v}) = \mathbf{v}$ equals $\mathbf{0}$ only for $\mathbf{v} = \mathbf{0}$, so the kernel is $\{\mathbf{0}\}$.

- Proyeksi ortogonal pada sumbu-$x$. The matrix is $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, whose kernel is the $y$-axis. The nonzero vector $(0,1)$ is mapped to $\mathbf{0}$, and $(0,1)$ and $(0,2)$ have the same image $\mathbf{0}$. Hence this operator is not one-to-one.

For linear operators on $\mathbb{R}^2$ being one-to-one is equivalent to being onto, so the first three maps are also surjective while the projection is not.
