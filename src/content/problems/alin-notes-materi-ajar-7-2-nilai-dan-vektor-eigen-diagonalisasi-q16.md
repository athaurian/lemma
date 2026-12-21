---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 16
question_label: "Post-test"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 46)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Six conceptual questions grouped as one post-test problem."
---

## Problem

Post-test

1. Bagaimana menentukan nilai-nilai eigen matriks $A$?
2. Jika diberikan matriks $A$ dan nilai eigen $k$, bagaimana menentukan ruang eigennya?
3. Apakah ruang eigen memuat hanya vektor eigen?
4. Dua matriks mempunyai persamaan karakteristik sama, apa kesimpulanmu? Apakah mereka memiliki ruang-ruang eigen yang sama?
5. Terdapat basis dari $R^n$ yang terdiri atas vektor-vektor eigen dari $A$. Apa kesimpulannya?
6. $A$ dapat didiagonalkan secara ortogonal, apa kesimpulanmu?

## Hint

Each question asks about one definition or one theorem: the characteristic equation, the null space of $A - kI$, the subspace structure of an eigenspace, similarity invariants, Theorem 7.4, and Theorem 7.7.

## Solution

1. Solve the characteristic equation $\det(\lambda I - A) = 0$ (equivalently $\det(A - \lambda I) = 0$). The left side is a polynomial in $\lambda$ of degree $n$, and its roots are exactly the eigenvalues of $A$. For a triangular matrix the eigenvalues are simply the diagonal entries.

2. The eigenspace of $k$ is the solution set of the homogeneous system $(A - kI)\mathbf{x} = \mathbf{0}$, that is, the null space of $A - kI$. Row reduce the augmented matrix $\left(A - kI \mid \mathbf{0}\right)$, express the basic variables in terms of the free variables, and write the general solution as a span of basis vectors.

3. No. The eigenspace $E_k = \{\mathbf{x} : A\mathbf{x} = k\mathbf{x}\}$ is a subspace, so it contains the zero vector, which is never an eigenvector, and it is closed under addition and scalar multiplication. Every nonzero vector in $E_k$ is an eigenvector, so $E_k$ consists of all eigenvectors of $k$ together with $\mathbf{0}$.

4. Two matrices with the same characteristic polynomial have the same eigenvalues with the same algebraic multiplicities, hence the same determinant and the same trace. They need not have the same eigenspaces. For example, $A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ both have $(\lambda - 1)^2$, but $E_1(A) = R^2$ while $E_1(B) = \operatorname{span}\left\{\begin{pmatrix} 1 \\ 0 \end{pmatrix}\right\}$. The two matrices are also not similar, since $A$ is diagonalizable and $B$ is not.

5. $A$ has $n$ linearly independent eigenvectors, so by Theorem 7.4 $A$ dapat didiagonalkan. If the basis vectors are the columns of $P$, then $P$ is invertible and $P^{-1}AP$ is diagonal.

6. $A$ is a symmetric matrix (Theorem 7.7: $A$ is orthogonally diagonalizable if and only if $A$ is symmetric). Equivalently, $A$ has an orthonormal set of $n$ eigenvectors, all its eigenvalues are real, and there is an orthogonal matrix $P$ and a diagonal matrix $D$ with $A = PDP^T = PDP^{-1}$.
