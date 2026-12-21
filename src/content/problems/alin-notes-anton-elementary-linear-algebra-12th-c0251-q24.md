---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 24
question_label: "4.4 Exercise 27"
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

Prove that if $S = \{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r\}$ is a linearly dependent set of vectors in a vector space $V$, and if $\mathbf{v}_{r+1}, \ldots, \mathbf{v}_n$ are any vectors in $V$ that are not in $S$, then $\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r, \mathbf{v}_{r+1}, \ldots, \mathbf{v}_n\}$ is also linearly dependent.

## Hint

Extend the nontrivial dependence on $S$ by zero coefficients.

## Solution

Because $S$ is linearly dependent, there are scalars $c_1, \ldots, c_r$, not all zero, with
$$c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r = \mathbf{0}.$$
Then
$$c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r + 0\mathbf{v}_{r+1} + \cdots + 0\mathbf{v}_n = \mathbf{0}$$
is a nontrivial linear combination of the enlarged set, so that set is linearly dependent.
