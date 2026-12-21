---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q030"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 30
question_label: "4.9 Exercise 30"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q030.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

30. Let $A$ be a $7 \times 6$ matrix such that $A\mathbf{x} = \mathbf{0}$ has only the trivial solution. Find the rank and nullity of $A$.

## Hint

Only the trivial solution means the null space is $\{\mathbf{0}\}$. Then use Formula (4).

## Solution

The solution space of $A\mathbf{x} = \mathbf{0}$ is the null space, so having only the trivial solution means $\operatorname{nullity}(A) = 0$. Since $A$ has $n = 6$ columns, Formula (4) gives
$$\operatorname{rank}(A) = 6 - \operatorname{nullity}(A) = 6.$$
So $\operatorname{rank}(A) = 6$ and $\operatorname{nullity}(A) = 0$.
