---
id: "alin-npc-lk-04-q05"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 5
question_label: "B5"
points: 14
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-04-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan matriks

$$A = \begin{bmatrix} 5 & 2 & 0 \\ 2 & 5 & 0 \\ -3 & 4 & 6 \end{bmatrix}.$$

a. (4 poin) Tentukan multiplisitas geometri dan multiplisitas aljabar dari masing-masing nilai eigen.

b. (5 poin) Apakah matriks di atas dapat didiagonalkan? Jika bisa, tentukan diagonalisasi matriks $A$. (tuliskan langkah-langkahnya!). Jika tidak bisa, jelaskan alasannya!

c. (5 poin) Tunjukkan bahwa terdapat basis $\mathbb{R}^{3}$ yang terdiri atas vektor-vektor eigen dari $A$.

## Hint

The matrix is block lower triangular, so its eigenvalues are the eigenvalues of the $2 \times 2$ block together with $6$. Three distinct eigenvalues settle diagonalizability at once.

## Solution

a. Since $A$ is block lower triangular with the block $\begin{bmatrix} 5 & 2 \\ 2 & 5 \end{bmatrix}$ and the entry $6$,

$$\det(A - \lambda I) = \left((5 - \lambda)^{2} - 4\right)(6 - \lambda) = (7 - \lambda)(3 - \lambda)(6 - \lambda).$$

The eigenvalues are $7$, $3$, and $6$. They are all distinct, so each has algebraic multiplicity $1$. Since the algebraic multiplicity is $1$, the geometric multiplicity is also $1$ (it is at least $1$ and at most the algebraic multiplicity). Hence:

| Eigenvalue | Algebraic multiplicity | Geometric multiplicity |
| --- | --- | --- |
| $7$ | $1$ | $1$ |
| $3$ | $1$ | $1$ |
| $6$ | $1$ | $1$ |

b. Yes, $A$ is diagonalizable, because it has three distinct eigenvalues, so the geometric multiplicities sum to $3$.

Find one eigenvector per eigenvalue.

For $\lambda = 7$:

$$A - 7I = \begin{bmatrix} -2 & 2 & 0 \\ 2 & -2 & 0 \\ -3 & 4 & -1 \end{bmatrix},$$

the first two rows give $x = y$, and the third gives $-3x + 4y - z = 0$, so with $x = y$ we get $z = x$. Take $\mathbf{p}_1 = (1,1,1)^{T}$.

For $\lambda = 3$:

$$A - 3I = \begin{bmatrix} 2 & 2 & 0 \\ 2 & 2 & 0 \\ -3 & 4 & 3 \end{bmatrix},$$

the first rows give $y = -x$, and the third gives $-3x + 4y + 3z = 0$, so $-7x + 3z = 0$ and $z = \frac{7x}{3}$. Take $x = 3$ and $\mathbf{p}_2 = (3,-3,7)^{T}$.

For $\lambda = 6$:

$$A - 6I = \begin{bmatrix} -1 & 2 & 0 \\ 2 & -1 & 0 \\ -3 & 4 & 0 \end{bmatrix},$$

the first two rows force $x = y = 0$, while $z$ is free. Take $\mathbf{p}_3 = (0,0,1)^{T}$.

Therefore

$$P = \begin{bmatrix} 1 & 3 & 0 \\ 1 & -3 & 0 \\ 1 & 7 & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 7 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 6 \end{bmatrix}, \qquad A = PDP^{-1}.$$

c. The three vectors $\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_3$ belong to eigenspaces of three distinct eigenvalues. Eigenvectors from distinct eigenvalues are linearly independent: if $c_1\mathbf{p}_1 + c_2\mathbf{p}_2 + c_3\mathbf{p}_3 = \mathbf{0}$, applying $A$ gives $7c_1\mathbf{p}_1 + 3c_2\mathbf{p}_2 + 6c_3\mathbf{p}_3 = \mathbf{0}$, and subtracting suitable multiples repeatedly forces $c_1 = c_2 = c_3 = 0$. Alternatively, expanding along the third column gives $\det(P) = 1 \cdot ((1)(-3) - (3)(1)) = -6 \neq 0$. Three independent vectors in $\mathbb{R}^{3}$ form a basis, so $\{\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_3\}$ is a basis of $\mathbb{R}^{3}$ consisting of eigenvectors of $A$.
