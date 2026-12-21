---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q239"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 239
question_label: "6.4 Exercise 31"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 399 / book p. 385)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $A$ has linearly independent column vectors, and if $b$ is orthogonal to the column space of $A$, then the least squares solution of $Ax = b$ is $x = 0$.

## Hint

The projection of $b$ on the column space is zero, and the least squares solutions satisfy $Ax = \operatorname{proj} b$.

## Solution

If $b$ is orthogonal to the column space $W$ of $A$, then $\operatorname{proj}_W b = 0$. Least squares solutions are exactly the solutions of $Ax = \operatorname{proj}_W b = 0$. Since the columns of $A$ are linearly independent, $Ax = 0$ has only the trivial solution, so $x = 0$ is the least squares solution.
