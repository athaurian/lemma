---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q20"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 20
question_label: "19"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$A$ atau $B$ tidak mempunyai invers'
  - key: "b"
    text: '$A$ atau $B$ matriks nol'
  - key: "c"
    text: '$A$ dan $B$ matriks nol'
  - key: "d"
    text: '$A$ dan $B$ tidak mempunyai invers'
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 40-41)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui bahwa $A$ dan $B$ matriks persegi dan $AB = O$ (matriks nol), maka dapat disimpulkan bahwa

Select one:

a. $A$ atau $B$ tidak mempunyai invers

b. $A$ atau $B$ matriks nol

c. $A$ dan $B$ matriks nol

d. $A$ dan $B$ tidak mempunyai invers

## Hint

If both matrices were invertible, what would that say about $AB$? Then look for examples with $A = O$ and $B = I$.

## Solution

**a. $A$ atau $B$ tidak mempunyai invers.**

If both $A$ and $B$ were invertible, then $AB$ would be invertible (with inverse $B^{-1}A^{-1}$). But $O$ is not invertible, a contradiction. Hence at least one of $A$, $B$ has no inverse.

The other options are too strong:

- b and c fail for $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$: neither is zero, yet $AB = O$.
- d fails for $A = O$, $B = I$: $AB = O$ while $B$ is invertible.
