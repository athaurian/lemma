---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

21. Let $Ax=0$ be a homogeneous system of $n$ linear equations in $n$ unknowns that has only the trivial solution. Prove that if $k$ is any positive integer, then the system $A^kx=0$ also has only the trivial solution.

## Hint

Use the equivalence between "only the trivial solution" and invertibility, then exploit that a product of invertible matrices is invertible.

## Solution

Since the homogeneous system $Ax=0$ has only the trivial solution, Theorem 1.6.4 (parts (a) and (b)) says that $A$ is invertible.

Let $k$ be a positive integer. The matrix $A^k$ is a product of $k$ invertible matrices, so $A^k$ is invertible as well. Applying Theorem 1.6.4 to $A^k$, the homogeneous system $A^kx=0$ has only the trivial solution.

Equivalently, every solution satisfies $x=(A^k)^{-1}0=0$.
