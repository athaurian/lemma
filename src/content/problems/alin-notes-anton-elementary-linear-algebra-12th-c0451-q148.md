---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 148
question_label: "8.2 Exercise 44"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Prove: If there exists an onto linear transformation $T : V \to W$, then $\dim(V) \ge \dim(W)$.

## Hint

The range is $W$, and $\operatorname{rank}(T) \le \dim(V)$.

## Solution

Since $T$ is onto, $R(T) = W$, so $\operatorname{rank}(T) = \dim(W)$. The rank is the dimension of the range, which is a subspace of $W$ and is spanned by the images of a basis of $V$, so $\operatorname{rank}(T) \le \dim(V)$ (or apply the dimension theorem when $V$ is finite-dimensional: $\dim(V) = \operatorname{rank}(T) + \operatorname{nullity}(T) \ge \operatorname{rank}(T)$). Hence $\dim(W) = \operatorname{rank}(T) \le \dim(V)$.
