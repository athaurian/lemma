---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q12"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 12
question_label: "32"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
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

32. $A$ similar dengan $B$ apakah $A^{-1}$ similar dengan $B^{-1}$.

## Hint

Invert $B = P^{-1}AP$, and use $(P^{-1})^{-1} = P$.

## Solution

Yes, provided $A$ (equivalently $B$) is invertible. From $B = P^{-1}AP$,

$$B^{-1} = (P^{-1}AP)^{-1} = P^{-1}A^{-1}(P^{-1})^{-1} = P^{-1}A^{-1}P.$$

So $A^{-1}$ is similar to $B^{-1}$, with the same similarity matrix $P$. If $A$ is singular then neither $A^{-1}$ nor $B^{-1}$ exists, since similar matrices are both invertible or both singular.
