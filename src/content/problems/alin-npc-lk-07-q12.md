---
id: "alin-npc-lk-07-q12"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 1
question_label: "1"
points: 10
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 1)"
has_diagram: false
---

## Problem

1. Berikan contoh matriks $A$ dengan ordo 2x2 beserta vektor $\mathbf{a}$ dan $\mathbf{b}$, dengan ketentuan $\mathbf{a}$ merupakan vektor eigen dari $A$ dan $\mathbf{b}$ bukan merupakan vektor eigen dari $A$. Tentukan juga nilai eigen yang bersesuaian dengan $\mathbf{a}$.

## Hint

Pick a $2 \times 2$ matrix whose action on one vector is a pure scaling, and check that a second vector is not scaled by any single factor.

## Solution

Take
$$A = \begin{bmatrix} 10 & -9 \\ 4 & -2 \end{bmatrix}, \qquad \mathbf{a} = \begin{bmatrix} 3 \\ 2 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}.$$
Then
$$A\mathbf{a} = \begin{bmatrix} 30-18 \\ 12-4 \end{bmatrix} = \begin{bmatrix} 12 \\ 8 \end{bmatrix} = 4\begin{bmatrix} 3 \\ 2 \end{bmatrix} = 4\mathbf{a},$$
so $\mathbf{a}$ is an eigenvector of $A$ with corresponding eigenvalue $\lambda = 4$.

On the other hand
$$A\mathbf{b} = \begin{bmatrix} 10-18 \\ 4-4 \end{bmatrix} = \begin{bmatrix} -8 \\ 0 \end{bmatrix}.$$
If $A\mathbf{b} = k\mathbf{b}$ for some $k \in \mathbb{R}$, the second component would give $0 = 2k$, hence $k = 0$, but then the first component would have to be $0$ instead of $-8$. So $\mathbf{b}$ is not an eigenvector of $A$.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, p. 1), bobot 10:

- $A = \begin{bmatrix} 10 & -9 \\ 4 & -2 \end{bmatrix}$, $\mathbf{a} = \begin{bmatrix} 3 \\ 2 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.
- $A\mathbf{a} = \begin{bmatrix} 12 \\ 8 \end{bmatrix} = 4\begin{bmatrix} 3 \\ 2 \end{bmatrix} = 4\mathbf{a}$, so the eigenvalue is $k = 4$.
- $A\mathbf{b} = \begin{bmatrix} -8 \\ 0 \end{bmatrix} \neq k\begin{bmatrix} 1 \\ 2 \end{bmatrix} = k\mathbf{b}$ for every $k \in \mathbb{R}$.