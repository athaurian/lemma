---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 147
question_label: "7.3 Exercise 31"
points: null
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

31. Let $x^{T}Ax$ be a quadratic form in the variables $x_1, x_2, \ldots, x_n$, and define $T \colon \mathbb{R}^n \to \mathbb{R}$ by $T(x) = x^{T}Ax$.

a. Show that $T(x + y) = T(x) + 2x^{T}Ay + T(y)$.

b. Show that $T(cx) = c^2T(x)$.

## Hint

Expand $T(x + y)$ using bilinearity of the matrix product and use the symmetry of $A$ to combine the two mixed terms.

## Solution

**a.** By bilinearity of the product,
$$T(x + y) = (x + y)^{T}A(x + y) = x^{T}Ax + x^{T}Ay + y^{T}Ax + y^{T}Ay.$$
The mixed terms are equal because $y^{T}Ax$ is a scalar, hence equal to its transpose, and
$$y^{T}Ax = (y^{T}Ax)^{T} = x^{T}A^{T}y = x^{T}Ay$$
since $A$ is symmetric. Therefore
$$T(x + y) = T(x) + 2x^{T}Ay + T(y).$$

**b.** Since scalars pull out of the product,
$$T(cx) = (cx)^{T}A(cx) = c\,x^{T}A\,cx = c^2x^{T}Ax = c^2T(x).$$
