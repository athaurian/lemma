---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

33. Prove: If the entries in each row of an $n \times n$ matrix $A$ add up to zero, then the determinant of $A$ is zero. [Hint: Consider the product $A\mathbf{x}$, where $\mathbf{x}$ is the $n \times 1$ matrix, each of whose entries is one.]

## Hint

A square matrix with a nontrivial vector in its null space is singular.

## Solution

Let $\mathbf{x}$ be the $n \times 1$ matrix whose entries are all one. The $i$th entry of $A\mathbf{x}$ is the sum of the entries in the $i$th row of $A$, which is zero by hypothesis. Hence $A\mathbf{x} = \mathbf{0}$.

Since $\mathbf{x} \neq \mathbf{0}$, the matrix $A$ has a nontrivial null space, so $A$ is not invertible. For a square matrix that means $\det(A) = 0$.
