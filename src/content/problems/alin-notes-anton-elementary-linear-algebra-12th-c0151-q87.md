---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q87.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -11)"
rubric_files: []
has_diagram: false
---

## Problem

7. Find the initial point $P$ of a nonzero vector $\mathbf{u} = \overrightarrow{PQ}$ with terminal point $Q(3, 0, -5)$ and such that

a. $\mathbf{u}$ has the same direction as $\mathbf{v} = (4, -2, -1)$.

b. $\mathbf{u}$ is oppositely directed to $\mathbf{v} = (4, -2, -1)$.

## Hint

$\mathbf{u} = Q - P$ and $\mathbf{u}$ is a scalar multiple of $\mathbf{v}$. Same direction means a positive multiple, opposite direction a negative multiple.

## Solution

Since $\mathbf{u} = Q - P = (3, 0, -5) - P$, we have $P = Q - \mathbf{u}$.

a. $\mathbf{u} = t\mathbf{v}$ with $t > 0$, so $P = (3, 0, -5) - t(4, -2, -1) = (3 - 4t, 2t, -5 + t)$ for $t > 0$. For example, $t = 1$ gives $P(-1, 2, -4)$.

b. $\mathbf{u} = -t\mathbf{v}$ with $t > 0$, so $P = (3, 0, -5) + t(4, -2, -1) = (3 + 4t, -2t, -5 - t)$ for $t > 0$. For example, $t = 1$ gives $P(7, -2, -6)$.
