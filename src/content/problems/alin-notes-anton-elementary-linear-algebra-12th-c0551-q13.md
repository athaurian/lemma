---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 13
question_label: "9.4 Exercise 13"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $A$ is an $m \times n$ matrix, then $A^T A$ and $AA^T$ have the same rank.

## Hint

Show that $A^T A$ and $A$ have the same null space, and apply the same argument to $A^T$.

## Solution

First observe that $A$ and $A^T A$ have the same null space. If $A\mathbf{x} = \mathbf{0}$, then $A^T A\mathbf{x} = A^T\mathbf{0} = \mathbf{0}$. Conversely, if $A^T A\mathbf{x} = \mathbf{0}$, then
$$
\|A\mathbf{x}\|^2 = (A\mathbf{x})^T(A\mathbf{x}) = \mathbf{x}^T A^T A\mathbf{x} = 0,
$$
so $A\mathbf{x} = \mathbf{0}$. Hence $N(A^T A) = N(A)$.

By the rank-nullity theorem, $\operatorname{rank}(A^T A) = n - \dim N(A^T A) = n - \dim N(A) = \operatorname{rank}(A)$.

Applying the same result to the $n \times m$ matrix $A^T$ gives $\operatorname{rank}(AA^T) = \operatorname{rank}(A^T)$, and $\operatorname{rank}(A^T) = \operatorname{rank}(A)$ because row and column rank agree. Therefore $\operatorname{rank}(A^T A) = \operatorname{rank}(AA^T)$.
