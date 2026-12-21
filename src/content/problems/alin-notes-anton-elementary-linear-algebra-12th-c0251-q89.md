---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 89
question_label: "4.6 Exercise 24"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
references:
  - kind: theorem
    label: "Theorem 4.6.6(a)"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 266
    excerpt: "If $W$ is a subspace of a finite-dimensional vector space $V$, then: (a) $W$ is finite-dimensional. (b) $\\dim(W) \\le \\dim(V)$. (c) $W = V$ if and only if $\\dim(W) = \\dim(V)$."
has_diagram: false
has_illegible: false
---

## Problem

Prove part (a) of Theorem 4.6.6.

## Hint

Take a maximal linearly independent set in $W$. Theorem 4.6.2(a) bounds its size, and the Plus/Minus Theorem shows that it must span $W$.

## Solution

Let $V$ have dimension $n$ and let $W$ be a subspace. Choose a linearly independent set $T = \{\mathbf{w}_1, \ldots, \mathbf{w}_k\}$ in $W$ of maximal size. Such a maximal set exists: independent sets in $W$ are independent sets in $V$, so by Theorem 4.6.2(a) they have at most $n$ vectors, and repeatedly adjoining a vector outside the span (while possible) terminates after at most $n$ steps.

The set $T$ spans $W$: if some $\mathbf{w} \in W$ were outside $\operatorname{span}(T)$, then by the Plus/Minus Theorem (4.6.3a) the set $T \cup \{\mathbf{w}\}$ would still be linearly independent in $W$, contradicting maximality. Hence $T$ is a basis for $W$ with $k \le n$ vectors, so $W$ is finite-dimensional.
