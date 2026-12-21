---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 21
question_label: "4.4 Exercise 24"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 252 / book p. 238)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is a linearly independent set of vectors, then so are $\{\mathbf{v}_1, \mathbf{v}_2\}$, $\{\mathbf{v}_1, \mathbf{v}_3\}$, $\{\mathbf{v}_2, \mathbf{v}_3\}$, $\{\mathbf{v}_1\}$, $\{\mathbf{v}_2\}$, and $\{\mathbf{v}_3\}$.

## Hint

A dependence among a subset, padded with zero coefficients, is a dependence among the whole set.

## Solution

Suppose a subset $S'$ of $S = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ were linearly dependent. Then there are scalars $c_i$, not all zero, corresponding to the vectors in $S'$ with
$$\sum_{\mathbf{v}_i \in S'} c_i\mathbf{v}_i = \mathbf{0}.$$
Assigning the coefficient $0$ to every vector of $S$ that is not in $S'$ gives
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0},$$
where the omitted coefficients are zero and at least one coefficient is nonzero. This is a nontrivial dependence among the vectors of $S$, contradicting the linear independence of $S$. Hence every subset listed, and in fact every subset of $S$, is linearly independent.
