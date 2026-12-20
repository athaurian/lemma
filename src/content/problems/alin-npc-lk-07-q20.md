---
id: "alin-npc-lk-07-q20"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 9
question_label: "9"
points: 20
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 7-8)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 7-8)"
has_diagram: false
audit_notes:
  - "The official answer to part c prints P A P = P A P with the transpose marks lost. The intended statement is P^T A P = P^{-1} A P = D."
---

## Problem

9. Misalkan matriks $A$ berukuran $n \times n$

a. Jelaskan apa yang dimaksud dengan $A$ dapat didiagonalkan dan tentukanlah juga syarat yang harus dipenuhi $A$ agar dapat didiagonalkan.

b. Bagaimanakah prosedur untuk mendiagonalkan $A$?

c. Jelaskan apa yang dimaksud dengan $A$ terdiagonalisasi secara ortogonal dan tentukanlah juga syarat yang harus dipenuhi $A$ agar dapat didiagonalkan.

d. Jelaskan apakah setiap matriks yang dapat didiagonalkan pasti dapat terdiagonalisasi secara ortogonal.

## Hint

Diagonalization means finding a basis of eigenvectors. Orthogonal diagonalization additionally requires the basis to be orthonormal, which is possible exactly for symmetric matrices.

## Solution

a. $A$ ( $n \times n$) is diagonalizable if there exists an invertible matrix $P$ such that $P^{-1}AP = D$ is a diagonal matrix. Equivalently, $A$ has $n$ linearly independent eigenvectors (a basis of $\mathbb{R}^{n}$ consisting of eigenvectors). A practical criterion is that the characteristic polynomial splits and, for every eigenvalue, the geometric multiplicity equals the algebraic multiplicity.

b. Procedure:
1. Compute the eigenvalues as roots of $\det(\lambda I - A) = 0$.
2. For each eigenvalue $\lambda$, find a basis of the eigenspace $Null(A - \lambda I)$.
3. Collect a set of $n$ linearly independent eigenvectors $\mathbf{p}_{1}, \dots, \mathbf{p}_{n}$.
4. Set $P = [\mathbf{p}_{1}\ \cdots\ \mathbf{p}_{n}]$ and $D = \operatorname{diag}(\lambda_{1}, \dots, \lambda_{n})$, where $\lambda_{i}$ corresponds to $\mathbf{p}_{i}$. Then $D = P^{-1}AP$.

c. $A$ is orthogonally diagonalizable if there is an orthogonal matrix $P$ (so $P^{-1} = P^{T}$) such that $P^{T}AP = P^{-1}AP = D$ is diagonal. The condition is that $A$ has $n$ orthonormal eigenvectors. By the spectral theorem this happens exactly when $A$ is symmetric ($A^{T} = A$).

d. No. If $A$ is orthogonally diagonalizable, then $A = PDP^{T}$ with $P$ orthogonal, and
$$A^{T} = (PDP^{T})^{T} = P D^{T} P^{T} = P D P^{T} = A,$$
so $A$ must be symmetric. A non-symmetric matrix can still be diagonalizable, for example $A = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}$ has distinct eigenvalues $1, 2$ and is diagonalizable, but it is not symmetric and hence not orthogonally diagonalizable.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, pp. 7-8), bobot: masing-masing bagian 5, total 20.

- a. Matriks $A$ dikatakan dapat didiagonalkan apabila terdapat matriks $P$ yang memiliki invers sedemikian sehingga $P^{-1}AP$ adalah matriks diagonal. Syarat agar $A$ dapat didiagonalkan adalah $A$ harus memiliki $n$ buah vektor eigen yang bebas linear.
- b. Pertama tentukanlah $n$ buah vektor eigen dari $A$ yang bebas linear, misalkan $\mathbf{p}_{1}, \mathbf{p}_{2}, \dots, \mathbf{p}_{n}$. Definisikan $P$ sebagai matriks yang kolom-kolomnya adalah $\mathbf{p}_{1}, \mathbf{p}_{2}, \dots, \mathbf{p}_{n}$. Matriks $D = P^{-1}AP$ adalah matriks diagonal yang anggota diagonalnya adalah $\lambda_{1}, \lambda_{2}, \dots, \lambda_{n}$, dengan $\lambda_{i}$ adalah nilai eigen yang bersesuaian dengan vektor eigen $\mathbf{p}_{i}$.
- c. Matriks $A$ dikatakan dapat terdiagonalisasi secara ortogonal apabila terdapat matriks $P$ yang memiliki invers sedemikian sehingga $P^{T}AP = P^{-1}AP$ adalah matriks diagonal. Syarat agar matriks $A$ terdiagonalkan secara ortogonal adalah $A$ harus memiliki $n$ buah vektor eigen yang ortonormal.
- d. Matriks yang dapat didiagonalkan secara orthogonal hanyalah matriks simetris yang dapat didiagonalkan. Misalkan $A = P^{-1}DP = P^{T}DP$, maka $A^{T} = (P^{T}DP)^{T} = P^{T}D^{T}(P^{T})^{T} = P^{T}DP = A$. Kita dapatkan $A = A^{T}$ sehingga $A$ haruslah matriks simetris yang dapat didiagonalkan jika ingin dilakukan diagonalisasi secara ortogonal.