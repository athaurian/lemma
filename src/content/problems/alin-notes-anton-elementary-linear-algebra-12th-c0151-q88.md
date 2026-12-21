---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q88.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -11)"
rubric_files: []
has_diagram: false
---

## Problem

8. Find the terminal point $Q$ of a nonzero vector $\mathbf{u} = \overrightarrow{PQ}$ with initial point $P(-1, 3, -5)$ and such that

a. $\mathbf{u}$ has the same direction as $\mathbf{v} = (6, 7, -3)$.

b. $\mathbf{u}$ is oppositely directed to $\mathbf{v} = (6, 7, -3)$.

## Hint

$\mathbf{u} = Q - P$, so $Q = P + \mathbf{u}$, where $\mathbf{u}$ is a positive or negative multiple of $\mathbf{v}$.

## Solution

a. $\mathbf{u} = t\mathbf{v}$ with $t > 0$, so $Q = (-1, 3, -5) + t(6, 7, -3) = (-1 + 6t, 3 + 7t, -5 - 3t)$ for $t > 0$. For example, $t = 1$ gives $Q(5, 10, -8)$.

b. $\mathbf{u} = -t\mathbf{v}$ with $t > 0$, so $Q = (-1 - 6t, 3 - 7t, -5 + 3t)$ for $t > 0$. For example, $t = 1$ gives $Q(-7, -4, -2)$.
