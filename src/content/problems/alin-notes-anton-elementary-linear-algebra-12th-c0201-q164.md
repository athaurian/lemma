---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 164
question_label: "26"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 234)"
rubric_files: []
has_diagram: false
---

## Problem

Show that Theorem 4.2.2 would be false if the word "intersection" was replaced with "union" by giving an example of a vector space $V$ and subspaces $U$ and $W$ such that the union of $U$ with $W$ is not a subspace of $V$.

## Hint

Take two different lines through the origin in $\mathbb{R}^2$.

## Solution

Let $V = \mathbb{R}^2$, $U$ the $x$-axis, and $W$ the $y$-axis. Both are subspaces. But $(1, 0) \in U$ and $(0, 1) \in W$ while $(1, 0) + (0, 1) = (1, 1) \notin U \cup W$. Hence $U \cup W$ is not closed under addition and is not a subspace of $V$.
