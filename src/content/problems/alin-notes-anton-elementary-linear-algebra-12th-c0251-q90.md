---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q90"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 90
question_label: "4.6 Exercise 25"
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
has_diagram: false
has_illegible: false
---

## Problem

Prove: A subspace of a finite-dimensional vector space is finite-dimensional.

## Hint

If the subspace were infinite-dimensional, you could keep adjoining vectors outside the current span forever, producing arbitrarily large linearly independent sets.

## Solution

Let $W$ be a subspace of a finite-dimensional vector space $V$, say $\dim V = n$. Every linearly independent subset of $W$ is a linearly independent subset of $V$, so by Theorem 4.6.2(a) it has at most $n$ vectors.

Suppose $W$ were infinite-dimensional. Starting from the empty set, repeatedly adjoin a vector of $W$ that is outside the span of the vectors chosen so far. Such a vector always exists: otherwise the chosen set would span $W$ with finitely many vectors, making $W$ finite-dimensional. Each step keeps the set linearly independent (Plus/Minus Theorem 4.6.3a), so after $n + 1$ steps we would have $n + 1$ linearly independent vectors in $V$, contradicting Theorem 4.6.2(a).

Hence $W$ is finite-dimensional.
