---
id: "alin-npc-lk-06-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 6
question_label: "B6"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ similar dengan $B$. Apakah $A$ dan $B$ mempunyai nilai eigen dan vektor eigen yang sama?

## Hint

Compare the characteristic polynomials. For the eigenvectors, conjugate by the change-of-basis matrix $P$.

## Solution

Let $B = P^{-1}AP$ with $P$ invertible.

**Eigenvalues: yes.** For every scalar $\lambda$,

$$\det(B - \lambda I) = \det(P^{-1}AP - \lambda P^{-1}P) = \det(P^{-1}(A - \lambda I)P) = \det(A - \lambda I),$$

so $A$ and $B$ have the same characteristic polynomial, hence the same eigenvalues with the same algebraic multiplicities.

**Eigenvectors: not necessarily.** If $\mathbf{x}$ is an eigenvector of $A$ for $\lambda$, then $A\mathbf{x} = \lambda\mathbf{x}$ and

$$B(P^{-1}\mathbf{x}) = P^{-1}AP(P^{-1}\mathbf{x}) = P^{-1}A\mathbf{x} = \lambda P^{-1}\mathbf{x},$$

so $P^{-1}\mathbf{x}$ is an eigenvector of $B$ for $\lambda$. In general $E_B(\lambda) = P^{-1}E_A(\lambda)$, and these spaces coincide only when $P$ preserves them (for instance when $P = I$, that is $A = B$).

Counterexample: $A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix} = P^{-1}AP$ with $P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. Both have eigenvalues $1$ and $2$, but $E_A(1) = \operatorname{span}\{e_1\}$ while $E_B(1) = \operatorname{span}\{e_2\}$.
