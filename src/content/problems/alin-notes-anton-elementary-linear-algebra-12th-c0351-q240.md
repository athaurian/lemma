---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q240"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 240
question_label: "6.4 Exercise 32"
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

Prove the implication (b) $\implies$ (a) of Theorem 6.4.3: if $A^TA$ is invertible, then the column vectors of $A$ are linearly independent.

## Hint

Suppose $Ax = 0$ and multiply on the left by $A^T$.

## Solution

Suppose $Ax = 0$. Then $A^TAx = 0$, and since $A^TA$ is invertible we get $x = (A^TA)^{-1}0 = 0$. Thus the homogeneous system $Ax = 0$ has only the trivial solution, which means the column vectors of $A$ are linearly independent.
