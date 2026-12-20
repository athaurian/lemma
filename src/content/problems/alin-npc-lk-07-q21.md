---
id: "alin-npc-lk-07-q21"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 10
question_label: "10"
points: 20
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 8-10)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 8-10)"
has_diagram: false
---

## Problem

10. Diberikan matriks $A = \begin{bmatrix} 4 & 0 & 1 \\ 2 & 3 & 2 \\ 1 & 0 & 4 \end{bmatrix}$

a. Tentukan multiplisitas geometri dan multiplisitas aljabar dari masing-masing nilai eigen matriks tersebut.

b. Apakah matriks di atas dapat didiagonalkan? Jika bisa, tentukan matriks P dan D nya. Jika tidak bisa, jelaskan alasannya.

## Hint

The characteristic polynomial factorizes as $(\lambda-3)^{2}(\lambda-5)$. Compute each eigenspace dimension separately.

## Solution

a. The characteristic equation is
$$\det(\lambda I - A) = \det\begin{bmatrix} \lambda - 4 & 0 & -1 \\ -2 & \lambda - 3 & -2 \\ -1 & 0 & \lambda - 4 \end{bmatrix} = (\lambda - 4)^{2}(\lambda - 3) - (\lambda - 3) = (\lambda - 3)\big((\lambda - 4)^{2} - 1\big),$$
that is,
$$\lambda^{3} - 11\lambda^{2} + 39\lambda - 45 = (\lambda - 3)^{2}(\lambda - 5) = 0.$$
So $\lambda = 3$ has algebraic multiplicity $2$ and $\lambda = 5$ has algebraic multiplicity $1$.

For $\lambda = 3$:
$$(3I - A)\mathbf{x} = \begin{bmatrix} -1 & 0 & -1 \\ -2 & 0 & -2 \\ -1 & 0 & -1 \end{bmatrix}\mathbf{x} = \mathbf{0}$$
gives $x_{1} + x_{3} = 0$ with $x_{2}$ free, so
$$\mathbf{x} = \begin{bmatrix} -t \\ s \\ t \end{bmatrix} = t\begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix} + s\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix},$$
the eigenspace has dimension $2$, and the geometric multiplicity of $\lambda = 3$ is $2$.

For $\lambda = 5$:
$$(5I - A)\mathbf{x} = \begin{bmatrix} 1 & 0 & -1 \\ -2 & 2 & -2 \\ -1 & 0 & 1 \end{bmatrix}\mathbf{x} = \mathbf{0}$$
gives $x_{1} = x_{3}$ and $x_{2} = 2x_{1}$, so $\mathbf{x} = t\begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}$ and the geometric multiplicity of $\lambda = 5$ is $1$. The geometric multiplicity equals the algebraic multiplicity for both eigenvalues.

b. Yes, $A$ is diagonalizable: it is $3 \times 3$ and has $3$ linearly independent eigenvectors $(-1,0,1)$, $(0,1,0)$ and $(1,2,1)$. Take
$$P = \begin{bmatrix} -1 & 0 & 1 \\ 0 & 1 & 2 \\ 1 & 0 & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 5 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} -1/2 & 0 & 1/2 \\ -1 & 1 & -1 \\ 1/2 & 0 & 1/2 \end{bmatrix}.$$
Then $D = P^{-1}AP$.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, pp. 8-10), bobot: masing-masing bagian 10, total 20.

- a. Persamaan karakteristik $(\lambda - 3)^{2}(\lambda - 5) = 0$: $\lambda = 3$ dengan multiplisitas aljabar 2, $\lambda = 5$ dengan multiplisitas aljabar 1. Ruang eigen $\lambda = 3$ adalah $\{(-t, s, t) : s, t \in \mathbb{R}\}$ berdimensi 2 (multiplisitas geometri 2). Ruang eigen $\lambda = 5$ adalah $\{(t, 2t, t) : t \in \mathbb{R}\}$ berdimensi 1 (multiplisitas geometri 1).
- b. $A$ dapat didiagonalkan karena berukuran $3 \times 3$ dan memiliki 3 vektor eigen yang bebas linear. $P = \begin{bmatrix} -1 & 0 & 1 \\ 0 & 1 & 2 \\ 1 & 0 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 5 \end{bmatrix}$, dan $P^{-1} = \begin{bmatrix} -1/2 & 0 & 1/2 \\ -1 & 1 & -1 \\ 1/2 & 0 & 1/2 \end{bmatrix}$.