---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q213"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 0
question_label: "TF(d)"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

(d) If $A$ is a $3 \times 3$ symmetric matrix, then $C_{ij} = C_{ji}$ for all $i$ and $j$.

## Hint

Compare the minor $M_{ij}$ with $M_{ji}$ when $A$ is symmetric.

## Solution

Let $B_{ij}$ be the matrix obtained by deleting row $i$ and column $j$ of $A$. Deleting row $i$ and column $j$ versus row $j$ and column $i$ produces matrices that are transposes of each other, so $B_{ji} = (B_{ij})^{T}$: since $A$ is symmetric, the entry in row $p$, column $q$ of $B_{ij}$ equals the entry in row $q$, column $p$ of $B_{ji}$.

A matrix and its transpose have the same determinant, so $M_{ji} = \det(B_{ji}) = \det(B_{ij}) = M_{ij}$. Also $(-1)^{ji} = (-1)^{ij}$ because $ji = ij$. Therefore

$$C_{ji} = (-1)^{ji} M_{ji} = (-1)^{ij} M_{ij} = C_{ij}.$$

The statement is **True**.
