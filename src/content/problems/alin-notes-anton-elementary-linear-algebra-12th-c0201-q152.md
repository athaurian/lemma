---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 152
question_label: "14"
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files: []
has_diagram: false
---

## Problem

Use the Subspace Test to determine which of the sets are subspaces of $\mathbb{R}^4$.

(a) All vectors $\mathbf{x}$ in $\mathbb{R}^4$ such that $A\mathbf{x} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$, where
$$A = \begin{bmatrix} 0 & -1 & 0 & 2 \\ -1 & 1 & 0 & 1 \end{bmatrix}.$$

(b) All vectors $\mathbf{x}$ in $\mathbb{R}^4$ such that $A\mathbf{x} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$, where $A$ is as in part (a).

## Hint

A set defined by $A\mathbf{x} = \mathbf{b}$ contains $\mathbf{0}$ only when $\mathbf{b} = \mathbf{0}$.

## Solution

(a) Not a subspace: $\mathbf{0}$ does not belong, since $A\mathbf{0} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \neq \begin{bmatrix} 0 \\ 1 \end{bmatrix}$.

(b) Subspace: it is the nullspace (kernel) of the matrix transformation $T_A$, which contains $\mathbf{0}$ and is closed under addition and scalar multiplication by linearity of $A$: $A(\mathbf{x} + \mathbf{y}) = A\mathbf{x} + A\mathbf{y} = \mathbf{0}$ and $A(k\mathbf{x}) = kA\mathbf{x} = \mathbf{0}$.

## Rubric Notes

No official answer is printed for even-numbered exercises.
