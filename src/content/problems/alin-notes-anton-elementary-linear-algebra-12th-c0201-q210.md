---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q210"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 210
question_label: "T3"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q210.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

For the following vectors, determine whether
$$\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\} = \operatorname{span}\{\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3\}:$$
$$
\begin{aligned}
\mathbf{v}_1 &= (-1, 2, 0, 1, 3), & \mathbf{v}_2 &= (7, 4, 6, -3, 1), & \mathbf{v}_3 &= (-5, 3, 1, 2, 4), \\
\mathbf{w}_1 &= (-6, 5, 1, 3, 7), & \mathbf{w}_2 &= (6, 6, 6, -2, 4), & \mathbf{w}_3 &= (2, 7, 7, -1, 5).
\end{aligned}
$$

## Hint

By Theorem 4.3.2 it suffices to check that every $\mathbf{v}_i$ is in the span of the $\mathbf{w}$'s and every $\mathbf{w}_j$ is in the span of the $\mathbf{v}$'s.

## Solution

Both sets span a $3$-dimensional subspace, and solving the corresponding systems gives
$$\mathbf{v}_1 = \tfrac{1}{2}\mathbf{w}_1 + \tfrac{1}{2}\mathbf{w}_2 - \tfrac{1}{2}\mathbf{w}_3, \quad \mathbf{v}_2 = -\tfrac{1}{2}\mathbf{w}_1 + \tfrac{1}{2}\mathbf{w}_2 + \tfrac{1}{2}\mathbf{w}_3, \quad \mathbf{v}_3 = \tfrac{1}{2}\mathbf{w}_1 - \tfrac{1}{2}\mathbf{w}_2 + \tfrac{1}{2}\mathbf{w}_3,$$
and
$$\mathbf{w}_1 = \mathbf{v}_1 + \mathbf{v}_3, \qquad \mathbf{w}_2 = \mathbf{v}_1 + \mathbf{v}_2, \qquad \mathbf{w}_3 = \mathbf{v}_2 + \mathbf{v}_3.$$
Each set is expressible in terms of the other, so the two spans are equal.
