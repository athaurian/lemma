---
id: "alin-npc-lk-02-q20"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 3
question_label: "B3"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui bahwa A dan B berordo nxn dan mempunyai invers, maka dapat disimpulkan matriks berikut ini juga mempunyai invers. Berikan penjelasan untuk semua pilihan jawaban dari a-e.

Catatan: Pilih semua jawaban yang benar, apabila Anda memilih jawaban yang salah, maka akan dikenakan penalti -1

a. $A^{T}$
b. $AB$
c. $A + B$
d. $kA$ untuk setiap skalar k
e. $A^{n}$ untuk setiap skalar n

## Hint

Use $\det$ multiplicativity and the identities $(A^T)^{-1} = (A^{-1})^T$ and $(AB)^{-1} = B^{-1}A^{-1}$. Test the suspicious options with tiny matrices.

## Solution

a. Correct. $\det(A^T) = \det(A) \neq 0$, and $(A^T)^{-1} = (A^{-1})^T$.

b. Correct. $\det(AB) = \det(A)\det(B) \neq 0$, and $(AB)^{-1} = B^{-1}A^{-1}$.

c. Not necessarily. Counterexample: $A = I$ and $B = -I$ are both invertible, but $A + B = 0$ is not. (For $A = I$ and $B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ the sum can be invertible, but the statement asks for every pair.)

d. Not for every scalar. If $k \neq 0$ then $kA$ is invertible with inverse $\frac{1}{k}A^{-1}$, but for $k = 0$ the matrix $kA$ is the zero matrix, which is not invertible.

e. Correct for every integer $n$ (positive, zero, or negative): $(A^n)^{-1} = (A^{-1})^n$, and $A^0 = I$. For a non-integer real exponent $A^n$ is not defined in general, so the statement should be read for integer $n$.

So the correct choices are a, b and e (with d correct only when $k \neq 0$).
