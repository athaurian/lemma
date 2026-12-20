---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 3
question_label: "03"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 7-8)"
rubric_files: []
has_diagram: false
---

## Problem

A berordo $n \times n$ dapat didiagonalkan maka A mempunyai $n$ nilai eigen berbeda (Benar atau Salah)

## Hint

Which implication is true, distinct eigenvalues giving diagonalizability or the reverse? Test the claim on the identity matrix.

## Solution

Salah (false). The true implication runs the other way: if an $n \times n$ matrix has $n$ distinct eigenvalues, then it is diagonalizable. The converse fails.

The matrix $A = I_n$ is diagonal, so it is diagonalizable, but its only eigenvalue is $1$, with algebraic multiplicity $n$.

Diagonalizability requires that for every eigenvalue the geometric multiplicity equals the algebraic multiplicity. It does not require the eigenvalues to be distinct.