---
id: "alin-slides-07-2a-aljabar-matriks-feb-2023-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian a) (Feb 2023)"
paper_slug: "alin-slides-07-2a-aljabar-matriks-feb-2023"
question_number: 2
question_label: "Matriks segitiga"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/07_2a Aljabar Matriks Feb 2023.pptx (slide 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Diberikan matriks-matriks berikut.

$$A = \begin{bmatrix} 1 & 4 & 7 \\ 0 & 5 & 8 \\ 0 & 0 & 9 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 5 & 0 \\ 3 & 6 & 9 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 5 & 0 \\ 0 & 0 & 9 \end{bmatrix}, \quad O = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

$A$: matriks segitiga atas. $B$: matriks segitiga bawah. $C$: matriks diagonal. $O$: matriks diagonal?

Apakah matriks nol persegi merupakan matriks segitiga? diagonal? EBT?

## Hint

Check each property against its definition. A matrix is triangular when everything on one side of the main diagonal is zero, diagonal when every off-diagonal entry is zero, and EBT (reduced row echelon form) is decided row by row.

## Solution

The matrix $A$ has zeros below the main diagonal, so it is upper triangular. The matrix $B$ has zeros above the main diagonal, so it is lower triangular. The matrix $C$ is both, which makes it diagonal.

For the square zero matrix $O$:

- Segitiga: yes. Every entry above the diagonal is $0$ and every entry below it is $0$, so $O$ is both upper and lower triangular.
- Diagonal: yes. Every off-diagonal entry is $0$.
- EBT: yes. The zero matrix has no nonzero row, so the conditions on leading ones hold vacuously. It is in EBT without being the identity matrix.
