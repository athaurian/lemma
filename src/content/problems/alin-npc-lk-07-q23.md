---
id: "alin-npc-lk-07-q23"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 12
question_label: "12"
points: 20
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 10-12)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 10-12)"
has_diagram: false
---

## Problem

12. Diberikan matriks $A = \begin{bmatrix} 5 & 2 & 0 \\ 2 & 5 & 0 \\ -3 & 4 & 6 \end{bmatrix}$.

a. Tentukan diagonalisasi matriks A, (tuliskan langkah-langkahnya).

b. Tunjukkan bahwa terdapat basis $\mathbb{R}^{3}$ yang terdiri atas vektor-vektor eigen dari A.

## Hint

Expand the characteristic determinant along the third column. Then find one eigenvector per eigenvalue and check the three are independent.

## Solution

a. Step 1, eigenvalues:
$$\det(\lambda I - A) = \det\begin{bmatrix} \lambda - 5 & -2 & 0 \\ -2 & \lambda - 5 & 0 \\ 3 & -4 & \lambda - 6 \end{bmatrix} = (\lambda - 6)\big((\lambda - 5)^{2} - 4\big) = (\lambda - 6)(\lambda - 7)(\lambda - 3) = 0,$$
so $\lambda = 7$, $\lambda = 6$ or $\lambda = 3$. (Expanded: $-\lambda^{3} + 16\lambda^{2} - 81\lambda + 126 = 0$.)

Step 2, eigenspaces:

For $\lambda = 7$:
$$(7I - A)\mathbf{x} = \begin{bmatrix} 2 & -2 & 0 \\ -2 & 2 & 0 \\ 3 & -4 & 1 \end{bmatrix}\mathbf{x} = \mathbf{0} \;\Rightarrow\; \mathbf{x} = t\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}.$$

For $\lambda = 6$:
$$(6I - A)\mathbf{x} = \begin{bmatrix} 1 & -2 & 0 \\ -2 & 1 & 0 \\ 3 & -4 & 0 \end{bmatrix}\mathbf{x} = \mathbf{0} \;\Rightarrow\; \mathbf{x} = t\begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}.$$

For $\lambda = 3$:
$$(3I - A)\mathbf{x} = \begin{bmatrix} -2 & -2 & 0 \\ -2 & -2 & 0 \\ 3 & -4 & -3 \end{bmatrix}\mathbf{x} = \mathbf{0} \;\Rightarrow\; \mathbf{x} = t\begin{bmatrix} 3 \\ -3 \\ 7 \end{bmatrix}.$$

Step 3, the diagonalization: with
$$P = \begin{bmatrix} 1 & 0 & 3 \\ 1 & 0 & -3 \\ 1 & 1 & 7 \end{bmatrix}, \qquad D = \begin{bmatrix} 7 & 0 & 0 \\ 0 & 6 & 0 \\ 0 & 0 & 3 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} 1/2 & 1/2 & 0 \\ -5/3 & 2/3 & 1 \\ 1/6 & -1/6 & 0 \end{bmatrix},$$
we have $D = P^{-1}AP$.

b. Let $S = \{(1,1,1), (0,0,1), (3,-3,7)\}$. These three vectors are eigenvectors of $A$, belonging to the three distinct eigenvalues $7$, $6$ and $3$. Eigenvectors belonging to distinct eigenvalues are linearly independent, and $\det(P) = 6 \neq 0$ confirms it directly. Hence $S$ is a linearly independent set of three vectors in $\mathbb{R}^{3}$, so it is a basis of $\mathbb{R}^{3}$ consisting of eigenvectors of $A$.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, pp. 10-12), bobot: bagian a 15, bagian b 5, total 20.

- a. Nilai eigen: $\lambda = 7$, $\lambda = 6$, $\lambda = 3$. Ruang eigen: untuk $\lambda = 7$, $\{(t,t,t) : t \in \mathbb{R}\}$. Untuk $\lambda = 6$, $\{(0,0,t) : t \in \mathbb{R}\}$. Untuk $\lambda = 3$, $\{(3t,-3t,7t) : t \in \mathbb{R}\}$. Dengan $P = \begin{bmatrix} 1 & 0 & 3 \\ 1 & 0 & -3 \\ 1 & 1 & 7 \end{bmatrix}$ dan $D = \begin{bmatrix} 7 & 0 & 0 \\ 0 & 6 & 0 \\ 0 & 0 & 3 \end{bmatrix}$ diperoleh $D = P^{-1}AP$.
- b. $S = \{(1,1,1), (0,0,1), (3,-3,7)\}$ adalah himpunan vektor-vektor eigen $A$ yang bebas linear sehingga merupakan basis di $\mathbb{R}^{3}$.

[Verification Note: the official answer prints "Ruang eigen dari $\lambda = 6$ adalah $\{(3t, -3t, 7t) : t \in \mathbb{R}\}$" for the third eigenspace. The eigenspace $\{(3t,-3t,7t)\}$ belongs to $\lambda = 3$ (sympy check: $A(3,-3,7)^{T} = 3(3,-3,7)^{T}$).]