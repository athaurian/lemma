---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 112)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the matrix operator $T_A$ on $R^n$ is invertible if and only if for every $\mathbf{b}$ in $R^n$ there exists a unique vector $\mathbf{x}$ in $R^n$ such that $T_A(\mathbf{x}) = \mathbf{b}$.

## Hint

$T_A(\mathbf{x}) = \mathbf{b}$ is the linear system $A\mathbf{x} = \mathbf{b}$.

## Solution

The equation $T_A(\mathbf{x}) = \mathbf{b}$ is exactly the linear system $A\mathbf{x} = \mathbf{b}$, where $A$ is $n \times n$.

If $T_A$ is invertible, then $A$ is invertible and $\mathbf{x} = A^{-1}\mathbf{b}$ is a solution for every $\mathbf{b}$. It is unique: if $A\mathbf{x}_1 = \mathbf{b} = A\mathbf{x}_2$, then $A(\mathbf{x}_1 - \mathbf{x}_2) = \mathbf{0}$, and multiplying by $A^{-1}$ gives $\mathbf{x}_1 = \mathbf{x}_2$.

Conversely, suppose $A\mathbf{x} = \mathbf{b}$ has a unique solution for every $\mathbf{b}$. In particular the homogeneous system $A\mathbf{x} = \mathbf{0}$ has only the trivial solution $\mathbf{x} = \mathbf{0}$ (since $\mathbf{0}$ is always a solution and it is unique). A square matrix with only the trivial solution of $A\mathbf{x} = \mathbf{0}$ is invertible. Hence $A$ is invertible and so is $T_A$.
