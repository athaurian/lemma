---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 86
question_label: "7"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

Consider the points $P(3, -1, 4)$, $Q(6, 0, 2)$, and $R(5, 1, 1)$. Find the point $S$ in $\mathbb{R}^3$ whose first component is $-1$ and such that $\overrightarrow{PQ}$ is parallel to $\overrightarrow{RS}$.

## Hint

Compute $\overrightarrow{PQ}$, write $\overrightarrow{RS}$ with unknown components, and impose $\overrightarrow{RS} = k\,\overrightarrow{PQ}$.

## Solution

$\overrightarrow{PQ} = (3, 1, -2)$. Write $S = (-1, s_2, s_3)$, so $\overrightarrow{RS} = (-6, s_2 - 1, s_3 - 1)$. Parallelism gives $\overrightarrow{RS} = k(3, 1, -2)$. From the first component, $-6 = 3k$, so $k = -2$. Then $s_2 - 1 = -2$, so $s_2 = -1$, and $s_3 - 1 = 4$, so $s_3 = 5$. Hence $S = (-1, -1, 5)$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $(-1, -1, 5)$
