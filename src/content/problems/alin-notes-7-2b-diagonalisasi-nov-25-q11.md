---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q11"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 11
question_label: "30"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 22)"
rubric_files: []
has_diagram: false
---

## Problem

30. $A$ dan $B$ similar maka $A$ dan $B$ sama2 mempunyai inverse atau tidak mempunyai inverse

## Hint

Use the determinant, or invert $B = P^{-1}AP$ directly.

## Solution

If $A$ and $B$ are similar, then $B = P^{-1}AP$ for an invertible $P$.

If $A$ is invertible, then

$$B^{-1} = (P^{-1}AP)^{-1} = P^{-1}A^{-1}P,$$

so $B$ is invertible as well.

If instead $B$ is invertible, then $A = PBP^{-1}$ is a product of invertible matrices, which means it is invertible.

Therefore $A$ and $B$ are either both invertible or both singular. Equivalently, $\det(A) = \det(B)$, so $A$ is invertible exactly when $B$ is.
