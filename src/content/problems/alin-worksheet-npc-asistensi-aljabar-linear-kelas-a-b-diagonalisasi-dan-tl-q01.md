---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 1
question_label: "01"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 3-4)"
rubric_files: []
has_diagram: false
---

## Problem

A dapat didiagonalkan maka A mempunyai inverse (Benar atau Salah)

## Hint

A diagonal matrix can still be singular. Look for a diagonalizable matrix with an eigenvalue equal to zero.

## Solution

Salah (false). If $A$ is diagonalizable, then $A = PDP^{-1}$ for an invertible $P$ and a diagonal $D$. Then $\det(A) = \det(D)$, which is the product of the diagonal entries of $D$, and those entries are exactly the eigenvalues of $A$. Nothing forces them to be nonzero.

For a counterexample,
$$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$$
is diagonal, so it is diagonalizable, but $\det(A) = 0$ and $A$ has no inverse.

So diagonalizability does not imply invertibility. The reverse implication fails too: $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ is invertible but not diagonalizable.