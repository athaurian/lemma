---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 4
question_label: "04"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 9-10)"
rubric_files: []
has_diagram: false
---

## Problem

A dapat didiagonalkan menjadi D oleh P, maka A dan D mempunyai vektor-vektor eigen yang sama (Benar atau Salah)

## Hint

Similar matrices share invariants such as trace, determinant, and eigenvalues. Do eigenvectors persist across a change of basis?

## Solution

Salah (false). If $A = PDP^{-1}$ with $D$ diagonal, then $A$ and $D$ are similar. They share the trace, the determinant, and the eigenvalues. The rank and the nullity also coincide.

Their eigenvectors are different in general. The eigenvectors of $D$ are the standard basis vectors, while the eigenvectors of $A$ are the columns of $P$ (up to scaling). For example
$$A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}, \qquad D = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}, \qquad P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}.$$
The vector $(0,1)$ is an eigenvector of $D$ for $\lambda = 2$, but $A(0,1) = (1,2) \neq 2(0,1)$, so it is not an eigenvector of $A$.