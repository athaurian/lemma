---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q238"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 238
question_label: "6.4 Exercise 30"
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

Prove: If $A$ has linearly independent column vectors, and if $Ax = b$ is consistent, then the least squares solution of the equation $Ax = b$ and the exact solution of $Ax = b$ are the same.

## Hint

If $b$ is in the column space, its orthogonal projection on that space is $b$ itself.

## Solution

If $Ax = b$ is consistent, then $b$ lies in the column space $W$ of $A$, so $\operatorname{proj}_W b = b$. Least squares solutions are exactly the vectors $x$ with

$$Ax = \operatorname{proj}_W b = b,$$

so they are exact solutions. Since the columns of $A$ are linearly independent, Theorem 6.4.4 (or Theorem 6.4.3) shows the least squares solution is unique, and it equals the unique exact solution.
