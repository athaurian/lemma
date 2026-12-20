---
id: "alin-npc-lk-07-q32"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 21
question_label: "C"
points: 10
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 16)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 16)"
has_diagram: false
audit_notes:
  - "Bonus reflection item. The answer key prints no solution for it."
---

## Problem

C. Refleksi: Jelaskan bagaimana kaitan antara konsep-konsep berikut ini: nilai eigen, aljabar matriks, sistem persamaan linier homogen, operasi baris elementer, dan determinan.

Bonus 10

## Hint

Follow one eigenvalue through the chain: $A\mathbf{x} = \lambda\mathbf{x}$ is a homogeneous system, its coefficient matrix is $\lambda I - A$, nontrivial solutions appear when the determinant vanishes, and row operations reveal them.

## Solution

The five concepts describe one circle of ideas.

- **Nilai eigen and aljabar matriks.** A scalar $\lambda$ is an eigenvalue of $A$ when $A\mathbf{x} = \lambda\mathbf{x}$ for some $\mathbf{x} \neq \mathbf{0}$. Rewriting with matrix algebra gives $(A - \lambda I)\mathbf{x} = \mathbf{0}$, or equivalently $(\lambda I - A)\mathbf{x} = \mathbf{0}$.
- **Sistem persamaan linier homogen.** The equation $(\lambda I - A)\mathbf{x} = \mathbf{0}$ is a homogeneous linear system. It always has the trivial solution, and the eigenvectors for $\lambda$ are exactly its nontrivial solutions. The eigenspace is its solution space (the null space of $\lambda I - A$).
- **Determinan.** A homogeneous system has a nontrivial solution exactly when its coefficient matrix is singular, i.e. $\det(\lambda I - A) = 0$. This characteristic equation is a polynomial in $\lambda$ whose roots are the eigenvalues. In particular, for $\lambda = 0$: $0$ is an eigenvalue iff $\det(A) = 0$ iff $A\mathbf{x} = \mathbf{0}$ has nontrivial solutions iff $A$ is not invertible.
- **Operasi baris elementer.** Row operations reduce $\lambda I - A$ to echelon form. The pivot structure shows whether free variables exist (nontrivial solutions of the homogeneous system), and the free variables parametrize the eigenspace. Row operations are also used to compute determinants (with the known effect of each operation) and to test invertibility ($\operatorname{rref}(A) = I$).
- **Closing the circle.** $\lambda$ is an eigenvalue of $A$ $\Leftrightarrow$ $\det(\lambda I - A) = 0$ $\Leftrightarrow$ $(\lambda I - A)\mathbf{x} = \mathbf{0}$ has a nontrivial solution $\Leftrightarrow$ the columns of $\lambda I - A$ are linearly dependent $\Leftrightarrow$ $\operatorname{rref}(\lambda I - A)$ has a zero row (free variable) $\Leftrightarrow$ there is an eigenvector, found by solving the reduced system.

The same chain explains why a matrix is invertible exactly when $0$ is not one of its eigenvalues, and why diagonalization is the search for a basis in which the matrix acts as pure scaling.

## Rubric Notes

The answer key prints only the reflection prompt (LK7_KJ_rev1.pdf, p. 16), with "Bonus 10" and no official answer.