---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 8
question_label: "6.5 Exercise 8"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

8. Prove that the columns of the $n \times (m + 1)$ matrix $M$ in Equation (11) are linearly independent if $n > m$ and at least $m + 1$ of the numbers $x_1, x_2, \ldots, x_n$ are distinct. [Hint: A nonzero polynomial of degree $m$ has at most $m$ distinct roots.]

## Hint

A dependence among the columns is a polynomial of degree at most $m$ vanishing at every $x_i$. Count its distinct roots.

## Solution

The $i$th row of $M$ is $(1, x_i, x_i^2, \ldots, x_i^m)$. Suppose
$$c_0\begin{bmatrix} 1 \\ \vdots \\ 1 \end{bmatrix} + c_1\begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix} + \cdots + c_m\begin{bmatrix} x_1^m \\ \vdots \\ x_n^m \end{bmatrix} = \mathbf{0}.$$
Then the polynomial $p(x) = c_0 + c_1x + \cdots + c_mx^m$ satisfies $p(x_i) = 0$ for $i = 1, \ldots, n$.

By hypothesis at least $m + 1$ of the $x_i$ are distinct, so $p$ has at least $m + 1$ distinct roots. But a nonzero polynomial of degree at most $m$ has at most $m$ distinct roots. Therefore $p$ is the zero polynomial, that is, $c_0 = c_1 = \cdots = c_m = 0$. Hence the columns of $M$ are linearly independent.
