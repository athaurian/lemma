---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ and $B$ are similar matrices, and if $B$ and $C$ are also similar matrices, then $A$ and $C$ are similar matrices.

## Hint

Compose the two similarity relations and use that the product of invertible matrices is invertible.

## Solution

If $B = P^{-1}AP$ and $C = Q^{-1}BQ$ for invertible $P$ and $Q$, then

$$C = Q^{-1}(P^{-1}AP)Q = (Q^{-1}P^{-1})A(PQ) = (PQ)^{-1}A(PQ).$$

Since $PQ$ is invertible, $A$ and $C$ are similar.
