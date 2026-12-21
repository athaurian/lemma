---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q007"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 7
question_label: "4.9 Exercise 7"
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

In each part, find the largest possible value for the rank of $A$ and the smallest possible value for the nullity of $A$.

a. $A$ is $4 \times 4$

b. $A$ is $3 \times 5$

c. $A$ is $5 \times 3$

## Hint

For an $m \times n$ matrix the rank is at most $\min(m, n)$ and the nullity is $n$ minus the rank.

## Solution

For an $m \times n$ matrix, $\operatorname{rank}(A) \le \min(m, n)$ because the rank is the dimension of both the row space (inside $\mathbb{R}^n$) and the column space (inside $\mathbb{R}^m$). Since $\operatorname{nullity}(A) = n - \operatorname{rank}(A)$, the largest rank gives the smallest nullity.

**a.** $m = n = 4$: largest rank $4$, smallest nullity $4 - 4 = 0$.

**b.** $m = 3$, $n = 5$: largest rank $3$, smallest nullity $5 - 3 = 2$.

**c.** $m = 5$, $n = 3$: largest rank $3$, smallest nullity $3 - 3 = 0$.
