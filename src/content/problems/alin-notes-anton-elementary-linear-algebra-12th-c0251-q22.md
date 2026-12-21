---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 22
question_label: "4.4 Exercise 25"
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

Prove that if $S = \{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r\}$ is a linearly independent set of vectors, then so is every nonempty subset of $S$.

## Hint

Pad a dependence in the subset with zero coefficients for the vectors left out.

## Solution

Let $S'$ be a nonempty subset of $S$ and suppose
$$\sum_{\mathbf{v}_i \in S'} c_i\mathbf{v}_i = \mathbf{0}$$
for some scalars $c_i$, not all zero. Setting $c_i = 0$ for the vectors of $S$ that are not in $S'$ gives a linear combination
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_r\mathbf{v}_r = \mathbf{0}$$
with at least one nonzero coefficient. This contradicts the linear independence of $S$. Therefore no such scalars exist, and $S'$ is linearly independent.
