---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 73
question_label: "4.6 Exercise 8"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q73.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, find a basis for the given subspace of $\mathbb{R}^4$, and state its dimension.

a. All vectors of the form $(a, b, c, 0)$.

b. All vectors of the form $(a, b, c, d)$, where $d = a + b$ and $c = a - b$.

c. All vectors of the form $(a, b, c, d)$, where $a = b = c = d$.

## Hint

Write each general vector as a combination of parameters.

## Solution

**a.** $(a, b, c, 0) = a(1, 0, 0, 0) + b(0, 1, 0, 0) + c(0, 0, 1, 0)$. A basis is $\{(1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 1, 0)\}$ and the dimension is $3$.

**b.** $(a, b, a - b, a + b) = a(1, 0, 1, 1) + b(0, 1, -1, 1)$. A basis is $\{(1, 0, 1, 1), (0, 1, -1, 1)\}$ and the dimension is $2$.

**c.** $(a, a, a, a) = a(1, 1, 1, 1)$. A basis is $\{(1, 1, 1, 1)\}$ and the dimension is $1$.
