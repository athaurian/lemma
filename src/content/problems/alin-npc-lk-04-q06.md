---
id: "alin-npc-lk-04-q06"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 6
question_label: "B6"
points: 15
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Matriks $A$ dan $B$ dikatakan similar jika dan hanya jika terdapat matriks $P$ sedemikian hingga $A = PBP^{-1}$. Jika $A$ dan $B$ similar, tunjukkan bahwa:

a. (3 poin) $\det(A) = \det(B)$.

b. (3 poin) $A$ dan $B$ bersama-sama mempunyai inverse atau tidak mempunyai inverse.

c. (3 poin) Persamaan karakteristik $A$ dan $B$ sama.

d. (3 poin) Nilai-nilai eigen $A$ sama dengan nilai-nilai eigen $B$.

e. (3 poin) Vektor-vektor eigen $A$ dan $B$ bisa jadi berbeda.

## Hint

Use $A = PBP^{-1}$ and the multiplicativity of the determinant. For (e) compare $A\mathbf{x} = \lambda \mathbf{x}$ with $B\mathbf{y} = \lambda \mathbf{y}$ through $\mathbf{x} = P\mathbf{y}$.

## Solution

Assume $A = PBP^{-1}$ with $P$ invertible.

a. Using $\det(XY) = \det(X)\det(Y)$ and $\det(P^{-1}) = 1/\det(P)$,

$$\det(A) = \det(PBP^{-1}) = \det(P)\det(B)\det(P^{-1}) = \det(B).$$

b. From (a), $\det(A) = \det(B)$, so $\det(A) \neq 0$ exactly when $\det(B) \neq 0$. Hence $A$ is invertible if and only if $B$ is invertible, that is, they are jointly invertible or jointly singular. Moreover, when they are invertible,

$$A^{-1} = (PBP^{-1})^{-1} = PB^{-1}P^{-1}.$$

c. The characteristic polynomial is invariant:

$$\det(A - \lambda I) = \det(PBP^{-1} - \lambda PIP^{-1}) = \det(P(B - \lambda I)P^{-1}) = \det(B - \lambda I).$$

So $A$ and $B$ have exactly the same characteristic polynomial.

d. The eigenvalues are the roots of the characteristic polynomial, counted with algebraic multiplicity. Since the two polynomials are identical by (c), their multisets of roots coincide, so $A$ and $B$ have the same eigenvalues with the same algebraic multiplicities.

e. The eigenvectors need not be the same. If $\mathbf{y}$ is an eigenvector of $B$ for $\lambda$, then

$$A(P\mathbf{y}) = PBP^{-1}P\mathbf{y} = PB\mathbf{y} = \lambda P\mathbf{y},$$

so $P\mathbf{y}$ is the corresponding eigenvector of $A$. The two eigenspaces are therefore related by $E_{\lambda}(A) = P E_{\lambda}(B)$, and they differ whenever $P$ is not the identity.

For example, take

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}, \qquad P = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \qquad B = P^{-1}AP = \begin{bmatrix} 1 & -1 \\ 0 & 2 \end{bmatrix}.$$

The matrices $A$ and $B$ are similar and both have eigenvalues $1$ and $2$. But

$$E_{2}(A) = \operatorname{span}\{(0,1)^{T}\}, \qquad E_{2}(B) = \operatorname{span}\{(1,-1)^{T}\},$$

so the eigenvectors are different.
