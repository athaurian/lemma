---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 62
question_label: "4.5 Exercise 31"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $V$ is a subspace of a vector space $W$ and if $V$ is infinite-dimensional, then so is $W$.

## Hint

A finite spanning set for $W$ would also span the subspace $V$.

## Solution

Suppose, for contradiction, that $W$ is finite-dimensional, with a finite spanning set $S$. Since $V \subseteq W$, every vector of $V$ is a vector of $W$ and hence is a linear combination of the vectors in $S$. Thus $S$ also spans $V$, which would make $V$ finite-dimensional, contradicting the hypothesis. Therefore $W$ is infinite-dimensional.
