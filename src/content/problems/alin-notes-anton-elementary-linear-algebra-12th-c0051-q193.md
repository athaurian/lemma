---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q193"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

30. Show that if $A$ is a symmetric $n\times n$ matrix and $B$ is any $n\times m$ matrix, then the following products are symmetric: $B^TB$, $BB^T$, $B^TAB$.

## Hint

A matrix $M$ is symmetric exactly when $M^T=M$. Use $(PQ)^T=Q^TP^T$ and $(P^T)^T=P$, together with $A^T=A$.

## Solution

Recall that $(PQ)^T=Q^TP^T$ and $(P^T)^T=P$.

$B^TB$: $(B^TB)^T=B^T(B^T)^T=B^TB$, so $B^TB$ is symmetric.

$BB^T$: $(BB^T)^T=(B^T)^TB^T=BB^T$, so $BB^T$ is symmetric.

$B^TAB$: since $A^T=A$,

$$(B^TAB)^T=B^TA^T(B^T)^T=B^TAB$$

so $B^TAB$ is symmetric.
