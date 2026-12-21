---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 87
question_label: "8"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q87.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the points $P(-3, 1, 0, 6)$, $Q(0, 5, 1, -2)$, and $R(-4, 1, 4, 0)$. Find the point $S$ in $\mathbb{R}^4$ whose third component is $6$ and such that $\overrightarrow{PQ}$ is parallel to $\overrightarrow{RS}$.

## Hint

Compute $\overrightarrow{PQ}$, write $\overrightarrow{RS}$ with unknown components, and impose $\overrightarrow{RS} = k\,\overrightarrow{PQ}$.

## Solution

$\overrightarrow{PQ} = (3, 4, 1, -8)$. Write $S = (s_1, s_2, 6, s_4)$, so $\overrightarrow{RS} = (s_1 + 4, s_2 - 1, 2, s_4)$. Parallelism gives $\overrightarrow{RS} = k(3, 4, 1, -8)$. From the third component, $2 = k$, so
$$s_1 + 4 = 6 \Rightarrow s_1 = 2, \quad s_2 - 1 = 8 \Rightarrow s_2 = 9, \quad s_4 = -16.$$
Hence $S = (2, 9, 6, -16)$.
