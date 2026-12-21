---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-28, prove that the stated property is a similarity invariant.

Rank

## Hint

Multiplying by an invertible matrix does not change the rank.

## Solution

Suppose $B = P^{-1}AP$ with $P$ invertible. Since $P$ and $P^{-1}$ are invertible, the map $x \mapsto Px$ is an isomorphism, and

$$Bx = 0 \iff P^{-1}APx = 0 \iff APx = 0 \iff Px \in \operatorname{null}(A).$$

Because $P$ is invertible, $x \in \operatorname{null}(B)$ if and only if $Px \in \operatorname{null}(A)$, so the two null spaces have the same dimension, that is, $\operatorname{nullity}(B) = \operatorname{nullity}(A)$. Both matrices have the same number of columns, so by the rank-nullity theorem $\operatorname{rank}(B) = \operatorname{rank}(A)$.
