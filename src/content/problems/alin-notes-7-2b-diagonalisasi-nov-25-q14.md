---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q14"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 14
question_label: "Latihan"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan: Buktikan

- $A$ dan $B$ similar, $\det(A) = \det(B)$
- $A$ dan $B$ similar, $A$ dan $B$ sama-sama mempunyai/ tidak mempunyai inverse
- $A$ similar dengan $B$, $B$ similar dengan $C$, maka $A$ similar dengan $C$

## Hint

Each item follows from writing $B = P^{-1}AP$ and using a multiplicative invariant.

## Solution

Throughout, $A$ and $B$ are similar: $B = P^{-1}AP$ for an invertible $P$.

(a) Determinant. $\det(B) = \det(P^{-1})\det(A)\det(P) = \det(A)$, since $\det(P^{-1})\det(P) = 1$.

(b) Invertibility. If $A$ is invertible, then $B^{-1} = (P^{-1}AP)^{-1} = P^{-1}A^{-1}P$ exists. If $A$ is singular, then $\det(B) = \det(A) = 0$, which makes $B$ singular too. Hence both have an inverse or neither does.

(c) Transitivity. If $C = Q^{-1}BQ$ with $Q$ invertible, then $C = (PQ)^{-1}A(PQ)$. Since $PQ$ is invertible, $A$ is similar to $C$.
