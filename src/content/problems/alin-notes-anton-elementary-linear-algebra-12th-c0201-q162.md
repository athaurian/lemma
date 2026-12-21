---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q162"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 162
question_label: "24"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the following subsets of $P_3$: $V$ consists of all polynomials $a_0 + a_1x + a_2x^2 + a_3x^3$ such that $a_0 + a_3 = 0$ and $W$ consists of all polynomials $p$ such that $p(1) = 0$.

(a) Use the Subspace Test to show that $V$ and $W$ are subspaces of $P_3$.

(b) Show that the set of all polynomials $p = a_0 + a_1x + a_2x^2 + a_3x^3$ such that $a_0 + a_3 = 0$ and $p(1) = 0$ is a subspace of $P_3$ without using the Subspace Test.

## Hint

For (b) note that the set is $V \cap W$ and use Theorem 4.2.2.

## Solution

(a) Both conditions are linear. $V$: the zero polynomial satisfies $0 + 0 = 0$, and if $a_0 + a_3 = 0$ and $b_0 + b_3 = 0$ then $(a_0 + b_0) + (a_3 + b_3) = 0$ and $(ka_0) + (ka_3) = 0$. $W$: the zero polynomial vanishes at $1$, and if $p(1) = q(1) = 0$ then $(p + q)(1) = 0$ and $(kp)(1) = 0$.

(b) The set is $V \cap W$, and Theorem 4.2.2 says that the intersection of subspaces is a subspace. By part (a), $V$ and $W$ are subspaces of $P_3$, so their intersection is a subspace of $P_3$.
