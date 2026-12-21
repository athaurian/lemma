---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ and $B$ be similar matrices. Prove:

(a) $A^T$ and $B^T$ are similar.

(b) If $A$ and $B$ are invertible, then $A^{-1}$ and $B^{-1}$ are similar.

## Hint

Start from $B = P^{-1}AP$ and use the identities $(P^{-1})^T = (P^T)^{-1}$ and $(P^{-1}AP)^{-1} = P^{-1}A^{-1}P$.

## Solution

Suppose $B = P^{-1}AP$ with $P$ invertible.

(a) Taking transposes:

$$B^T = (P^{-1}AP)^T = P^TA^T(P^{-1})^T = P^TA^T(P^T)^{-1},$$

which is exactly the statement that $B^T$ is similar to $A^T$ (with transition matrix $P^T$).

(b) If $A$ and $B$ are invertible, then

$$B^{-1} = (P^{-1}AP)^{-1} = P^{-1}A^{-1}(P^{-1})^{-1} = P^{-1}A^{-1}P,$$

so $B^{-1}$ is similar to $A^{-1}$.
