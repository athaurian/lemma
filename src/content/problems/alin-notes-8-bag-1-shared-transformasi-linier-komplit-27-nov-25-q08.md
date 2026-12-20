---
id: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Transformasi Linier"
paper_slug: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25"
question_number: 8
question_label: "Latihan"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8 bag 1 shared Transformasi Linier komplit 27 Nov 25.pdf (p. 28)"
rubric_files: []
has_diagram: false
---
## Problem

Latihan

a. Tulislah syarat transformasi linear dari Ruang Euclid $\mathbb{R}^n$ ke $\mathbb{R}^m$.
b. $T: \mathbb{R}^4 \to \mathbb{R}^7$, maka $[T]$ berordo $4 \times 7$ (B/S)
c. Berikan masing-masing satu contoh TL dan fungsi dari ruang vektor ke ruang vektor yang bukan TL.

## Hint

Recall the two defining properties and the shape of the standard matrix of a map from $\mathbb{R}^n$ to $\mathbb{R}^m$. For (c), pick one formula that is a matrix product and one with a nonlinear term.

## Solution

**a.** A function $T: \mathbb{R}^n \to \mathbb{R}^m$ is a linear transformation exactly when

$$T(u + v) = T(u) + T(v) \quad \text{and} \quad T(ku) = kT(u)$$

for all $u, v \in \mathbb{R}^n$ and every scalar $k$. Equivalently, $T$ is linear exactly when $T(x) = Ax$ for some $m \times n$ matrix $A$ and all $x \in \mathbb{R}^n$.

**b.** Salah (S). Since $T: \mathbb{R}^4 \to \mathbb{R}^7$, its standard matrix has $m = 7$ rows and $n = 4$ columns, so the order is $7 \times 4$, not $4 \times 7$.

**c.** A linear transformation: $T: \mathbb{R}^2 \to \mathbb{R}^3$ with

$$T(a, b) = (2a + b,\, a - b,\, 0).$$

It is linear because it is multiplication by the fixed matrix $\begin{bmatrix} 2 & 1 \\ 1 & -1 \\ 0 & 0 \end{bmatrix}$.

A function that is not linear: $T: \mathbb{R}^3 \to \mathbb{R}^2$ with

$$T(a, b, c) = (\sin a,\, b - c).$$

It is not linear since $T(\pi, 0, 0) = (0, 0)$ while $2T(\pi/2, 0, 0) = (2, 0)$.
