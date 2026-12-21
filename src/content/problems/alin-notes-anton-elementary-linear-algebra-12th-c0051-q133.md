---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

32. Prove that if $A$ is an invertible matrix and $B$ is row equivalent to $A$, then $B$ is also invertible.

## Hint

Express $B$ as a product of elementary matrices times $A$.

## Solution

Row equivalence means that $B$ is obtained from $A$ by a sequence of elementary row operations, so
$$B=E_k\cdots E_2E_1A$$
for elementary matrices $E_i$. Each $E_i$ is invertible, and $A$ is invertible by hypothesis, so $B$ is a product of invertible matrices and hence invertible. Equivalently, $A$ and $B$ have the same reduced row echelon form $I_n$, so $B$ is invertible by Theorem 1.5.3.
