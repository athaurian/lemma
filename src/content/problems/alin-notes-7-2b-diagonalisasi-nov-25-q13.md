---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q13"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 13
question_label: "Tunjukkan A similar C"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Tunjukkan bahwa: $A$ similar $B$, $B$ similar $C$, maka $A$ similar $C$

## Hint

Compose the two change-of-basis matrices: $B = P^{-1}AP$ and $C = Q^{-1}BQ$.

## Solution

Suppose $A$ is similar to $B$ and $B$ is similar to $C$. By definition,

$$B = P^{-1}AP, \qquad C = Q^{-1}BQ$$

for invertible matrices $P$ and $Q$. Substituting the first equation into the second,

$$C = Q^{-1}(P^{-1}AP)Q = (PQ)^{-1} A (PQ).$$

Since $PQ$ is invertible, $A$ is similar to $C$.
