---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q14"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 14
question_label: "14"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 33-34)"
rubric_files: []
has_diagram: false
---

## Problem

V berdimensi 3 dan W berdimensi 2, maka matriks transformasi $[T]$ dengan $T: V \to W$ berukuran 3x2 (Benar atau Salah)

## Hint

Count the rows and columns of $[T]$ from the dimensions of the codomain and the domain.

## Solution

Salah (false). For $T: V \to W$ with $\dim V = n$ and $\dim W = m$, the matrix $[T]$ is $m \times n$. It has one column per domain basis vector and one row per codomain basis vector. With $n = 3$ and $m = 2$, the size is $2 \times 3$, not $3 \times 2$.

For example, $T(a,b,c) = (a - c, 2b + 3c)$ maps $\mathbb{R}^3$ to $\mathbb{R}^2$ with
$$[T] = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 2 & 3 \end{pmatrix}.$$