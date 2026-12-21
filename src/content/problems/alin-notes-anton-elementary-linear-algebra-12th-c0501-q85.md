---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q85.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let $B = \{u_1, u_2, u_3\}$ and $B' = \{v_1, v_2, v_3\}$ be bases for a vector space $V$, and let

$$P = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 1 & 4 \\ 0 & 1 & 2 \end{bmatrix}$$

be the transition matrix from $B'$ to $B$.

(a) Express $v_1, v_2, v_3$ as linear combinations of $u_1, u_2, u_3$.

(b) Express $u_1, u_2, u_3$ as linear combinations of $v_1, v_2, v_3$.

## Hint

The columns of $P = P_{B' \to B}$ are the coordinate vectors of the $v_j$ relative to $B$. For (b) use $P^{-1}$.

## Solution

(a) Since $P$ is the transition matrix from $B'$ to $B$, its columns are $[v_1]_B, [v_2]_B, [v_3]_B$:

$$v_1 = 2u_1 + u_2, \quad v_2 = -u_1 + u_2 + u_3, \quad v_3 = 3u_1 + 4u_2 + 2u_3.$$

(b) $P^{-1} = P_{B \to B'}$ (here $\det P = 1$):

$$P^{-1} = \begin{bmatrix} -2 & 5 & -7 \\ -2 & 4 & -5 \\ 1 & -2 & 3 \end{bmatrix},$$

so

$$u_1 = -2v_1 - 2v_2 + v_3, \quad u_2 = 5v_1 + 4v_2 - 2v_3, \quad u_3 = -7v_1 - 5v_2 + 3v_3.$$
