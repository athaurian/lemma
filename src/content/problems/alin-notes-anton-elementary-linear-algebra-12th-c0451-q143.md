---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 143
question_label: "8.2 Exercise 39"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q143.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $J : P_1 \to \mathbb{R}$ be the integration transformation $J(p) = \int_{-1}^{1} p(x)\,dx$. Determine whether $J$ is one-to-one. Justify your answer.

## Hint

Write $p(x) = a+bx$ and compute the integral.

## Solution

For $p(x) = a+bx$,
$$J(p) = \int_{-1}^{1}(a+bx)\,dx = 2a.\ $$
This is $0$ whenever $a = 0$, for example for $p(x) = x \neq 0$. Hence the kernel is $\operatorname{span}\{x\} \neq \{0\}$ and $J$ is not one-to-one.
