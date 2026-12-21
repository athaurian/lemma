---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 160
question_label: "22"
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

Show that the solution vectors of a consistent nonhomogeneous system of $m$ linear equations in $n$ unknowns do not form a subspace of $\mathbb{R}^n$.

## Hint

Test closure under scalar multiplication with the scalar $0$ or $2$.

## Solution

Let $A\mathbf{x} = \mathbf{b}$ be consistent with $\mathbf{b} \neq \mathbf{0}$, and let $\mathbf{x}_0$ be a solution. The zero vector is not a solution because $A\mathbf{0} = \mathbf{0} \neq \mathbf{b}$. Equivalently, $2\mathbf{x}_0$ is not a solution since $A(2\mathbf{x}_0) = 2\mathbf{b} \neq \mathbf{b}$. Hence the solution set is not closed under scalar multiplication and is not a subspace of $\mathbb{R}^n$.
