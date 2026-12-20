---
id: "alin-npc-lk-07-q10"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-07"
question_number: 10
question_label: "B4"
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "A tidak memiliki nilai eigen nol"
  - key: "b"
    text: "Dimensi $range(T) = 0$"
  - key: "c"
    text: "Matriks standard transformasi $T^{-1}$ adalah $A^{-1}$"
  - key: "d"
    text: "$Kernel(T) = \\{\\mathbf{0}\\}$"
  - key: "e"
    text: "T merupakan isomorfisma"
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK7 (tidak wajib dikumpulkan)/LK07_TL_Des2025.pdf (p. 9)"
has_diagram: false
---

## Problem

4. $T$ merupakan operator linier dengan matriks standard $A_{n\times n}$ dan diketahui bahwa $A$ mempunyai inverse. Kalimat berikut di bawah ini yang SALAH adalah...

a. $A$ tidak memiliki nilai eigen nol

b. Dimensi $range(T) = 0$

c. Matriks standard transformasi $T^{-1}$ adalah $A^{-1}$

d. $Kernel(T) = \{\mathbf{0}\}$

e. $T$ merupakan isomorfisma

Alasan/penjelasan:

## Hint

An invertible matrix has full rank. What does that say about the dimension of the range?

## Solution

The false statement is **b**.

Since $A$ is invertible, $rank(A) = n$ and $Range(T) = Coll(A) = \mathbb{R}^{n}$, so $\dim(range(T)) = n$, not $0$.

The other statements are true:

- a: $0$ is an eigenvalue of $A$ if and only if $\det(A) = 0$. Here $A$ is invertible, so $\det(A) \neq 0$.
- c: from $T \circ T^{-1} = I$ and $T^{-1} \circ T = I$ we get $[T][T^{-1}] = I = [T^{-1}][T]$, hence $[T^{-1}] = [T]^{-1} = A^{-1}$.
- d: $Kernel(T) = Null(A) = \{\mathbf{0}\}$ because $A$ is invertible.
- e: $T$ is linear and bijective (trivial kernel and full range), so it is an isomorphism.