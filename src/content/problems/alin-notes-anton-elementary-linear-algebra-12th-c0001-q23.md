---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if the linear equations
$$x_1 + kx_2 = c \quad \text{and} \quad x_1 + lx_2 = d$$
have the same solution set, then the two equations are identical (i.e., $k = l$ and $c = d$).

## Hint

Each single equation describes a line, hence has infinitely many solutions. If the coefficient vectors were not proportional, the two lines would meet in exactly one point.

## Solution

Suppose $k \neq l$. Subtracting the equations gives $(k - l)x_2 = c - d$, so $x_2 = \frac{c-d}{k-l}$ is forced, and then $x_1 = c - kx_2$ is forced: the common solution set would be a single point. But the solution set of $x_1 + kx_2 = c$ alone is a line with infinitely many points, a contradiction. Hence $k = l$.

With $k = l$ the equations read $x_1 + kx_2 = c$ and $x_1 + kx_2 = d$. Taking $x_2 = 0$ gives $x_1 = c$ and $x_1 = d$, so the common solution set forces $c = d$.
