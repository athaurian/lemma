---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q040"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 40
question_label: "4.9 Exercise 40"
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

40. Prove: If a matrix $A$ is not square, then either the row vectors or the column vectors of $A$ are linearly dependent.

## Hint

Count how many vectors there are compared with the dimension of the space that contains them.

## Solution

Let $A$ be $m \times n$ with $m \ne n$.

- If $m > n$, the $m$ row vectors are vectors in $\mathbb{R}^n$. A set of more than $n$ vectors in an $n$-dimensional space is linearly dependent, so the row vectors are dependent.
- If $m < n$, the $n$ column vectors are vectors in $\mathbb{R}^m$, and a set of more than $m$ vectors in an $m$-dimensional space is linearly dependent, so the column vectors are dependent.

Since $A$ is not square, one of these two cases holds, which proves the claim.
