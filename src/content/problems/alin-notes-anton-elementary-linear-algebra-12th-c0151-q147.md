---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 186 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

33. Prove parts $(a)$ and $(b)$ of Theorem 3.2.1.

## Hint

Write $\|\mathbf{v}\| = \sqrt{v_1^2 + \cdots + v_n^2}$ and reason about sums of squares.

## Solution

Let $\mathbf{v} = (v_1, \ldots, v_n)$, so $\|\mathbf{v}\| = \sqrt{v_1^2 + \cdots + v_n^2}$.

(a) Each $v_i^2 \geq 0$, so the sum under the square root is nonnegative and $\|\mathbf{v}\| \geq 0$.

(b) $\|\mathbf{v}\| = 0$ if and only if $v_1^2 + \cdots + v_n^2 = 0$. A sum of squares of real numbers is zero exactly when every term is zero, so this happens if and only if $v_1 = \cdots = v_n = 0$, that is, $\mathbf{v} = \mathbf{0}$.
