---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q159"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 159
question_label: "7.4 Exercise 3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q159.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, find the maximum and minimum values of the given quadratic form subject to the constraint $x^2 + y^2 = 1$, and determine the values of $x$ and $y$ at which the maximum and minimum occur.

$$3x^2 + 7y^2$$

## Hint

The matrix of the form is diagonal, so its eigenvalues are the coefficients $3$ and $7$.

## Solution

The matrix is
$$A = \begin{bmatrix} 3 & 0 \\ 0 & 7 \end{bmatrix},$$
with eigenvalues $3$ and $7$ and unit eigenvectors $(1, 0)$ and $(0, 1)$. On the unit circle the maximum is $7$ at $(x, y) = (0, \pm 1)$ and the minimum is $3$ at $(x, y) = (\pm 1, 0)$.

Directly, $3x^2 + 7y^2 = 3 + 4y^2$ with $0 \le y^2 \le 1$, which gives the range $[3, 7]$.
