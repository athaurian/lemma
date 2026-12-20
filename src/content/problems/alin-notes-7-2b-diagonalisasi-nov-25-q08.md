---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 8
question_label: "27"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 22)"
rubric_files: []
has_diagram: false
---

## Problem

27. Apa artinya $A$ similar dengan $B$?

## Hint

Two matrices are similar when they represent the same linear map in different bases.

## Solution

By definition, if $A$ and $B$ are $n \times n$ matrices, $A$ is said to be similar to $B$ if $B = P^{-1}AP$ for an invertible matrix $P$:

$$B = P^{-1}AP.$$

Equivalently $A = PBP^{-1}$, so the relation is symmetric. The matrix $P$ is a change-of-basis matrix: $A$ and $B$ represent the same linear operator on $\mathbb{R}^n$ in two different bases, and $B = P^{-1}AP$ converts the representation from one basis to the other.

Similar matrices share these invariants:

- the determinant and the trace.
- the rank and the nullity.
- the characteristic polynomial and the eigenvalues.

In particular, $A$ is diagonalizable exactly when it is similar to a diagonal matrix.
