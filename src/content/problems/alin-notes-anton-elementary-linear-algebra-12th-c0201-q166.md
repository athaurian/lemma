---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q166"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 166
question_label: "28"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 234)"
rubric_files: []
has_diagram: false
---

## Problem

A function $f = f(x)$ in $F(-\infty, \infty)$ is odd if $f(-a) = -f(a)$ for all real numbers $a$. Prove that the set of odd functions is a subspace of $F(-\infty, \infty)$.

## Hint

Check the three conditions of the Subspace Test, evaluating at $-a$.

## Solution

Let $W$ be the set of odd functions. The zero function is odd. If $f, g \in W$ and $k$ is a scalar, then
$$(f + g)(-a) = -f(a) - g(a) = -(f + g)(a), \qquad (kf)(-a) = -kf(a) = -(kf)(a),$$
so $f + g \in W$ and $kf \in W$. Hence $W$ is a subspace of $F(-\infty, \infty)$.
