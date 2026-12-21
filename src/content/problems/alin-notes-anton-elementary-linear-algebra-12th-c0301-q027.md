---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q027"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 27
question_label: "4.9 Exercise 27"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

27. Suppose that $A$ is a $3 \times 3$ matrix whose null space is a line through the origin in 3-space. Can the row or column space of $A$ also be a line through the origin? Explain.

## Hint

A line through the origin in $\mathbb{R}^3$ is a 1-dimensional subspace, so use the dimension theorem: $\operatorname{rank}(A) + \operatorname{nullity}(A) = 3$.

## Solution

No. The null space is a line, so $\operatorname{nullity}(A) = 1$. By Formula (4), $\operatorname{rank}(A) = 3 - 1 = 2$. The row space and the column space both have dimension 2, so each is a plane through the origin in $\mathbb{R}^3$, not a line.
