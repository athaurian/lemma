---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q10"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 10
question_label: "29"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 22)"
rubric_files: []
has_diagram: false
---

## Problem

29 $A$ similar dengan $B$ tunjukkan $A$ dan $B$ mempunyai determinan yang sama

## Hint

Write $B = P^{-1}AP$ and use that the determinant is multiplicative.

## Solution

If $A$ and $B$ are similar, then $B = P^{-1}AP$ for an invertible $P$. Since $\det(XY) = \det(X)\det(Y)$ for square matrices and $\det(P^{-1}) = 1/\det(P)$,

$$\det(B) = \det(P^{-1}AP) = \det(P^{-1})\det(A)\det(P) = \frac{1}{\det(P)}\det(A)\det(P) = \det(A).$$

So similar matrices have equal determinants.
