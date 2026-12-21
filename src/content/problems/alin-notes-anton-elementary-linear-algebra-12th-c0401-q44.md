---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 44
question_label: "6 Supplementary Exercise 16"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 412 / book p. 398)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

16. Prove: If $A$ has linearly independent column vectors, and if $\mathbf{b}$ is orthogonal to the column space of $A$, then the least squares solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x} = \mathbf{0}$.

## Hint

Least squares solutions satisfy the normal equations $A^TA\mathbf{x} = A^T\mathbf{b}$. Use orthogonality to evaluate the right side.

## Solution

The least squares solutions of $A\mathbf{x} = \mathbf{b}$ are the solutions of the normal system
$$A^TA\mathbf{x} = A^T\mathbf{b}.$$
Since $\mathbf{b}$ is orthogonal to every vector in the column space of $A$, and the columns of $A$ span that space, $\mathbf{b}$ is orthogonal to each column of $A$. The $i$th entry of $A^T\mathbf{b}$ is the dot product of the $i$th column of $A$ with $\mathbf{b}$, so $A^T\mathbf{b} = \mathbf{0}$.

The normal system becomes $A^TA\mathbf{x} = \mathbf{0}$. Because $A$ has linearly independent columns, $A^TA$ is invertible, so the only solution is $\mathbf{x} = \mathbf{0}$.
