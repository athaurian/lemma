---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q198"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 198
question_label: "22"
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q198.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

Let $V$ be the solution space of the equation $4x - y + 2z = 0$, and let $W$ be the subspace of $\mathbb{R}^3$ spanned by $(1, 1, 1)$. Find a vector $\mathbf{v}$ in $V$ and a vector $\mathbf{w}$ in $W$ for which
$$\mathbf{v} + \mathbf{w} = (1, 0, 1).$$

## Hint

Write $\mathbf{w} = t(1, 1, 1)$, so $\mathbf{v} = (1, 0, 1) - t(1, 1, 1)$, and impose $4v_x - v_y + 2v_z = 0$.

## Solution

With $\mathbf{w} = t(1, 1, 1)$ we have $\mathbf{v} = (1 - t, -t, 1 - t)$. The condition on $\mathbf{v}$ gives
$$4(1 - t) - (-t) + 2(1 - t) = 6 - 5t = 0,$$
so $t = \tfrac{6}{5}$ and
$$\mathbf{w} = \left(\tfrac{6}{5}, \tfrac{6}{5}, \tfrac{6}{5}\right), \qquad \mathbf{v} = \left(-\tfrac{1}{5}, -\tfrac{6}{5}, -\tfrac{1}{5}\right).$$
Check: $4(-\tfrac{1}{5}) - (-\tfrac{6}{5}) + 2(-\tfrac{1}{5}) = 0$ and $\mathbf{v} + \mathbf{w} = (1, 0, 1)$.
