---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 9
question_label: "28"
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

28. $A$ similar dengan $B$, tunjukkan $B$ similar dengan $A$. Apakah $A$ similar dengan $A$

## Hint

Read the definition as $B = P^{-1}AP$ and solve for $A$. For the second part take the simplest invertible matrix.

## Solution

Assume $A$ is similar to $B$. Then $B = P^{-1}AP$ for an invertible $P$. Multiplying by $P$ on the left and by $P^{-1}$ on the right gives

$$A = PBP^{-1} = (P^{-1})^{-1} B (P^{-1}).$$

Since $P^{-1}$ is invertible, this says that $B$ is similar to $A$, with $P^{-1}$ in the role of the similarity matrix.

Yes, every matrix $A$ is similar to itself: take $P = I$, then $A = I^{-1}AI$. So similarity is reflexive and symmetric.
