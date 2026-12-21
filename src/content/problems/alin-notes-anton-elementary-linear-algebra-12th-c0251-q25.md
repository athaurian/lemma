---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 25
question_label: "4.4 Exercise 28"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 252 / book p. 238)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that in $P_2$ every set with more than three vectors is linearly dependent.

## Hint

A polynomial in $P_2$ has three coefficients. A homogeneous system with three equations and more than three unknowns has a nontrivial solution.

## Solution

Let $S = \{p_1, p_2, \ldots, p_m\}$ be a set of $m > 3$ polynomials in $P_2$, and write
$$p_i = a_i + b_i x + c_i x^2.$$
A linear combination $k_1p_1 + \cdots + k_mp_m$ is the zero polynomial exactly when
$$\sum_i k_i a_i = 0, \qquad \sum_i k_i b_i = 0, \qquad \sum_i k_i c_i = 0.$$
This is a homogeneous linear system of three equations in the $m > 3$ unknowns $k_1, \ldots, k_m$, so it has at least one free variable and hence a nontrivial solution. For such a solution,
$$k_1p_1 + \cdots + k_mp_m = 0$$
with not all $k_i$ zero, which proves that $S$ is linearly dependent.
