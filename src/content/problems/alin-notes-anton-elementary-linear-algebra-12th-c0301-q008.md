---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q008"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 8
question_label: "4.9 Exercise 8"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $A$ is an $m \times n$ matrix, what is the largest possible value for its rank and the smallest possible value for its nullity?

## Hint

The rank is bounded by the smaller of the two dimensions, and the nullity is $n$ minus the rank.

## Solution

The row space lies in $\mathbb{R}^n$ and the column space lies in $\mathbb{R}^m$, so $\operatorname{rank}(A) \le \min(m, n)$. This bound is attained, for example by the matrix whose first $\min(m, n)$ diagonal entries are 1 and whose other entries are 0.

Since $\operatorname{nullity}(A) = n - \operatorname{rank}(A)$, the smallest possible nullity is
$$n - \min(m, n) = \max(0, n - m).$$
It is attained by the same matrix.
