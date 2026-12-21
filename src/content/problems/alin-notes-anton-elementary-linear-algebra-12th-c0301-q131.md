---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 131
question_label: "5.2 Exercise 25"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $A$, $B$, and $C$ are $n \times n$ matrices such that $A$ is similar to $B$ and $B$ is similar to $C$, do you think that $A$ must be similar to $C$? Justify your answer.

## Hint

Chain the two similarity relations and combine the two invertible matrices into one.

## Solution

Yes, $A$ must be similar to $C$: similarity is transitive.

Since $A$ is similar to $B$, there is an invertible matrix $P$ with

$$B = P^{-1}AP.$$

Since $B$ is similar to $C$, there is an invertible matrix $Q$ with

$$C = Q^{-1}BQ.$$

Substituting the first relation into the second,

$$C = Q^{-1}(P^{-1}AP)Q = (PQ)^{-1}A(PQ).$$

The matrix $PQ$ is invertible, so $A$ is similar to $C$. Together with reflexivity ($A = I^{-1}AI$) and symmetry ($B = P^{-1}AP$ implies $A = PBP^{-1}$), this shows that similarity is an equivalence relation.
