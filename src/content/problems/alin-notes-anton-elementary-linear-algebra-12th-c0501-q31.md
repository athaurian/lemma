---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 507)"
rubric_files: []
has_diagram: false
---

## Problem

Let $C$ and $D$ be $m \times n$ matrices, and let $B = \{v_1, v_2, \ldots, v_n\}$ be a basis for a vector space $V$. Prove that if $C[x]_B = D[x]_B$ for all $x$ in $V$, then $C = D$.

## Hint

Apply the hypothesis to each basis vector $v_j$, for which $[v_j]_B = e_j$.

## Solution

For each $j = 1, \ldots, n$, the coordinate vector of $v_j$ relative to $B$ is the standard unit vector $e_j$. The hypothesis gives

$$C e_j = D e_j \quad \text{for every } j.$$

But $Ce_j$ is the $j$-th column of $C$ and $De_j$ is the $j$-th column of $D$, so all corresponding columns agree. Therefore $C = D$.
