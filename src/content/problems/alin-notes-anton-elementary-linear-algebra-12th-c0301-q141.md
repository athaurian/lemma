---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 141
question_label: "5.2 Exercise 35"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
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

Prove that similar matrices have the same rank and nullity.

## Hint

Write $B = P^{-1}AP$ and use that multiplication by an invertible matrix preserves rank.

## Solution

Let $A$ and $B$ be similar, so $B = P^{-1}AP$ for some invertible $P$.

Rank: if $X$ is any matrix and $Q$ is invertible, then multiplication by $Q$ does not change rank, because $Q$ is an isomorphism on the column space: $Q(X\mathbf{c}) = (QX)\mathbf{c}$ shows the columns of $X$ and $QX$ have the same linear dependencies, and $XQ$ is just $X$ with its columns permuted among the columns of $XQ$, so it has the same column space as $X$. Applying this twice,

$$\operatorname{rank}(B) = \operatorname{rank}(P^{-1}AP) = \operatorname{rank}(AP) = \operatorname{rank}(A).$$

Nullity: for an $n \times n$ matrix, nullity $= n - \operatorname{rank}$. Hence

$$\operatorname{nullity}(B) = n - \operatorname{rank}(B) = n - \operatorname{rank}(A) = \operatorname{nullity}(A).$$

Alternatively, $\mathbf{x} \in \ker(A)$ if and only if $P^{-1}\mathbf{x} \in \ker(B)$, and $\mathbf{x} \mapsto P^{-1}\mathbf{x}$ is an isomorphism, so the two kernels have the same dimension.
