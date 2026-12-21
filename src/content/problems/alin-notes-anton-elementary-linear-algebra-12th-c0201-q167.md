---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q167"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 167
question_label: "29"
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

If $U$ and $W$ are subspaces of a vector space $V$, then the sum of $U$ and $W$ is the set $U + W$ consisting of all vectors of the form $\mathbf{u} + \mathbf{w}$, where $\mathbf{u}$ is a vector in $U$ and $\mathbf{w}$ is a vector in $W$. Prove that $U + W$ is a subspace of $V$.

## Hint

Check the three conditions of the Subspace Test, using the closure properties of $U$ and $W$.

## Solution

$U + W$ contains $\mathbf{0} = \mathbf{0} + \mathbf{0}$. If $\mathbf{u}_1 + \mathbf{w}_1$ and $\mathbf{u}_2 + \mathbf{w}_2$ are in $U + W$, then
$$(\mathbf{u}_1 + \mathbf{w}_1) + (\mathbf{u}_2 + \mathbf{w}_2) = (\mathbf{u}_1 + \mathbf{u}_2) + (\mathbf{w}_1 + \mathbf{w}_2) \in U + W$$
since $\mathbf{u}_1 + \mathbf{u}_2 \in U$ and $\mathbf{w}_1 + \mathbf{w}_2 \in W$, and
$$k(\mathbf{u}_1 + \mathbf{w}_1) = k\mathbf{u}_1 + k\mathbf{w}_1 \in U + W.$$
Hence $U + W$ is a subspace of $V$.
