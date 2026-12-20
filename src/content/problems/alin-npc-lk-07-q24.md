---
id: "alin-npc-lk-07-q24"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 13
question_label: "13"
points: 20
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 12-14)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 12-14)"
has_diagram: false
---

## Problem

13. Matriks A dan B dikatakan similar jika dan hanya jika terdapat matriks P sedemikian hingga $A = PBP^{-1}$. Jika A dan B similar, tunjukkan bahwa

a. $Det(A) = det(B)$

b. A dan B bersama-sama mempunyai inverse atau tidak mempunyai inverse.

c. Persamaan karakteristik A dan B sama.

d. Nilai-nilai eigen A sama dengan nilai-nilai eigen B.

e. Vektor-vektor eigen A dan B bisa jadi berbeda.

## Hint

Substitute $A = PBP^{-1}$ everywhere. For determinants and characteristic polynomials use multiplicativity, $\det(XY) = \det(X)\det(Y)$ and $\det(\lambda I - PBP^{-1}) = \det(P(\lambda I - B)P^{-1})$.

## Solution

Let $A = PBP^{-1}$ with $P$ invertible.

a.
$$\det(A) = \det(PBP^{-1}) = \det(P)\det(B)\det(P^{-1}) = \det(P)\det(P^{-1})\det(B) = \det(B).$$

b. From (a), $\det(A) = \det(B)$, so $\det(A) \neq 0$ if and only if $\det(B) \neq 0$: either both are invertible or neither is. Explicitly, if $B$ is invertible then $A^{-1} = (PBP^{-1})^{-1} = PB^{-1}P^{-1}$, and symmetrically $B^{-1} = P^{-1}A^{-1}P$.

c.
$$\det(\lambda I - A) = \det(\lambda I - PBP^{-1}) = \det(P(\lambda I)P^{-1} - PBP^{-1}) = \det\big(P(\lambda I - B)P^{-1}\big) = \det(P)\det(\lambda I - B)\det(P^{-1}) = \det(\lambda I - B).$$
So $A$ and $B$ have the same characteristic polynomial, hence the same characteristic equation.

d. Since the characteristic polynomials are equal, their roots are equal, and the eigenvalues are exactly the roots of the characteristic polynomial, counted with algebraic multiplicity. Hence $A$ and $B$ have the same eigenvalues.

e. Let $\mathbf{x}$ be an eigenvector of $A$ with eigenvalue $\lambda$, so $A\mathbf{x} = \lambda\mathbf{x}$. Then
$$PBP^{-1}\mathbf{x} = \lambda\mathbf{x} \;\Rightarrow\; B(P^{-1}\mathbf{x}) = P^{-1}(\lambda\mathbf{x}) = \lambda(P^{-1}\mathbf{x}).$$
Since $P^{-1}\mathbf{x} \neq \mathbf{0}$, it is an eigenvector of $B$ for the same $\lambda$. It need not equal $\mathbf{x}$, so the eigenvectors can differ. For example $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix} = P\begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}P^{-1}$ with $P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$: the eigenvalue $1$ has eigenvector $(1,0)$ for $B$, while $P(1,0) = (0,1)$ is the eigenvector of $A$ for the same eigenvalue.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, pp. 12-14), bobot: masing-masing bagian 4, total 20.

- a. $\det(A) = \det(PBP^{-1}) = \det(P)\det(B)\det(P^{-1}) = \det(P)\det(P^{-1})\det(B) = \det(B)$.
- b. Jika $A$ memiliki invers maka $P^{-1}A^{-1}P$ adalah invers dari $B$, dan sebaliknya $A^{-1} = PB^{-1}P^{-1}$ bila $B$ memiliki invers. Jadi $A$ memiliki invers jika dan hanya jika $B$ memiliki invers.
- c. $\det(\lambda I - A) = \det(\lambda I - PBP^{-1}) = \det(P(\lambda I - B)P^{-1}) = \det(P)\det(\lambda I - B)\det(P^{-1}) = \det(\lambda I - B)$, jadi persamaan karakteristik $A$ dan $B$ sama.
- d. Karena persamaan karakteristik $A$ dan $B$ sama maka akar-akarnya pun sama sehingga nilai eigen $A$ dan $B$ sama.
- e. Jika $\lambda$ nilai eigen $A$ dengan vektor eigen $\mathbf{x}$, maka $P^{-1}\mathbf{x}$ adalah vektor eigen $B$ untuk $\lambda$ yang sama, tetapi belum tentu $P^{-1}\mathbf{x} = \mathbf{x}$, sehingga vektor eigen $A$ dan $B$ bisa berbeda.