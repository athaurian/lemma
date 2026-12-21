---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 23
question_label: "4.4 Exercise 26"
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

Prove that if $S = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is a linearly dependent set of vectors in a vector space $V$, and $\mathbf{v}_4$ is any vector in $V$ that is not in $S$, then $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\}$ is also linearly dependent.

## Hint

Reuse the nontrivial dependence among $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ and give $\mathbf{v}_4$ coefficient zero.

## Solution

Since $S$ is linearly dependent, there are scalars $c_1, c_2, c_3$, not all zero, with
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}.$$
Then
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 + 0\mathbf{v}_4 = \mathbf{0}$$
is a linear combination of the four vectors in which not all coefficients are zero. Hence the enlarged set is linearly dependent.
