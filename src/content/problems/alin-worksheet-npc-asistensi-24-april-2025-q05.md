---
id: "alin-worksheet-npc-asistensi-24-april-2025-q05"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Soal RHKD Aljabar Linear (24 April 2025)"
paper_slug: "alin-worksheet-npc-asistensi-24-april-2025"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ dan $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$'
  - key: "b"
    text: '$\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ dan $\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$'
  - key: "c"
    text: '$\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ dan $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$'
  - key: "d"
    text: '$\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ dan $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$'
correct_choice: "a"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-24-april-2025-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi 24 April 2025.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ dan $B$ adalah vektor di $M^{2 \times 2}$. Jika diketahui $\langle A, B \rangle = \operatorname{trace}(A^{T}B)$, maka pasangan vektor berikut ini yang orthogonal adalah...

a. $\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ dan $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$

b. $\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ dan $\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$

c. $\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ dan $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$

d. $\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ dan $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$

## Hint

For $2 \times 2$ matrices, $\operatorname{trace}(A^{T}B)$ is just the entrywise sum $\sum a_{ij}b_{ij}$. Compute it for each pair.

## Solution

Write $A = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ and $B = \begin{pmatrix} b_{11} & b_{12} \\ b_{21} & b_{22} \end{pmatrix}$. Then

$$A^{T}B = \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}\begin{pmatrix} b_{11} & b_{12} \\ b_{21} & b_{22} \end{pmatrix} = \begin{pmatrix} b_{11} & b_{12} \\ 2b_{11} - b_{21} & 2b_{12} - b_{22} \end{pmatrix},$$

so $\operatorname{trace}(A^{T}B) = b_{11} + 2b_{12} - b_{22}$.

- a. $B = I$: $1 + 0 - 1 = 0$. Orthogonal.
- b. $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$: $0 + 0 - 1 = -1 \neq 0$.
- c. $B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$: $1 + 0 - 0 = 1 \neq 0$.
- d. $B = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$: $1 + 0 - (-1) = 2 \neq 0$.

Only the pair in **a** has inner product zero.
