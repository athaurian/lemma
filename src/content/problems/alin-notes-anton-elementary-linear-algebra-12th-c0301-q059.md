---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q059"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 59
question_label: "Chapter 4 Supplementary Exercise 12"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Show that the set of all polynomials in $P_n$ that have a horizontal tangent at $x = 0$ is a subspace of $P_n$. Find a basis for this subspace.

## Hint

A horizontal tangent at $x = 0$ means $p'(0) = 0$. Express this condition in terms of the coefficients of $p$.

## Solution

The condition is $p'(0) = 0$. If $p'(0) = q'(0) = 0$, then $(p + q)'(0) = 0$ and $(kp)'(0) = 0$, and the zero polynomial satisfies the condition, so the set is a subspace of $P_n$. It is the kernel of the linear functional $p \mapsto p'(0)$.

For $p = a_0 + a_1x + \cdots + a_nx^n$ we have $p'(x) = a_1 + 2a_2x + \cdots + na_nx^{n-1}$, so $p'(0) = a_1$. Hence the subspace consists of the polynomials with $a_1 = 0$, and
$$\{1, x^2, x^3, \ldots, x^n\}$$
is a basis (for $n \ge 1$). Its dimension is $n$.
