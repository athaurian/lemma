---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 9
question_label: "09"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 23-24)"
rubric_files: []
has_diagram: false
---

## Problem

Bagaimana mengidentifikasi apakah fungsi di ruang euclid itu adalah transformasi linear?

## Hint

Look for a matrix representation. If $T(\mathbf{x}) = [T]\mathbf{x}$ for a matrix $[T]$, the map is linear.

## Solution

A function $T: \mathbb{R}^n \to \mathbb{R}^m$ is a linear transformation exactly when it can be written as
$$T(\mathbf{x}) = [T]\mathbf{x}$$
for an $m \times n$ matrix $[T]$, the standard matrix. To decide, check these points.

1. Each component of $T$ is a linear combination of the input variables. No constant term, no product of variables, no power other than $1$, and no nonlinear function such as $\sin$ or a square root may appear.
2. $T(\mathbf{0}) = \mathbf{0}$.
3. $T(u + v) = T(u) + T(v)$ and $T(ku) = kT(u)$ for all vectors $u, v$ and scalars $k$.

A single failure proves that the map is not linear. The standard matrix is built from the images of the standard basis vectors, because the $j$-th column of $[T]$ is $T(e_j)$.

For example, $T(a,b,c) = (\alpha_1 a + \alpha_2 b + \alpha_3 c,\, \beta_1 a + \beta_2 b + \beta_3 c)$ is linear with
$$[T] = \begin{pmatrix} \alpha_1 & \alpha_2 & \alpha_3 \\ \beta_1 & \beta_2 & \beta_3 \end{pmatrix}, \qquad T\begin{pmatrix} a \\ b \\ c \end{pmatrix} = [T]\begin{pmatrix} a \\ b \\ c \end{pmatrix}.$$