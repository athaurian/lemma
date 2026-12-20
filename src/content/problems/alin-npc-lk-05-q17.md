---
id: "alin-npc-lk-05-q17"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 17
question_label: "B8"
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$Kernel(T) = \{0\}$'
  - key: "b"
    text: '$T$ mempunyai nilai eigen 1 dan -1'
  - key: "c"
    text: '$Range(T) = \mathbb{R}^{2}$'
  - key: "d"
    text: '$T$ isomorfisma'
correct_choice:
  - "a"
  - "b"
  - "c"
  - "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini merupakan sifat dari operator linear pencerminan pada sumbu-$y$ di $\mathbb{R}^{2}$.

**Pilihan Ganda** (bisa lebih dari 1 jawaban)

a. $Kernel(T) = \{0\}$

b. $T$ mempunyai nilai eigen 1 dan -1

c. $Range(T) = \mathbb{R}^{2}$

d. $T$ isomorfisma

Alasan/penjelasan:

## Hint

Reflection across the y-axis sends $(x,y)$ to $(-x,y)$. Write its matrix and check invertibility, kernel, range and eigenvalues.

## Solution

The reflection across the y-axis is $T(x,y) = (-x,y)$, with standard matrix
$$[T] = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}.$$
Since $\det [T] = -1 \neq 0$, the matrix is invertible.

- **a.** $Kernel(T) = Null([T]) = \{(0,0)\}$, true.
- **b.** The eigenvalues of a diagonal matrix are its diagonal entries, $-1$ and $1$. The eigenvector for $\lambda = 1$ is $(0,1)$ (the y-axis, fixed by the reflection) and the eigenvector for $\lambda = -1$ is $(1,0)$. True.
- **c.** $Range(T) = Coll([T]) = \mathbb{R}^{2}$, because the rank is 2. True.
- **d.** $T$ is linear, injective and surjective, so it is an isomorphism. In fact $T$ is its own inverse: $T(T(x,y)) = T(-x,y) = (x,y)$. True.

All four properties hold: **a, b, c, d**.
