---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 132
question_label: "7.3 Exercise 16"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q132.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–16, identify the conic section represented by the equation by rotating axes to place the conic in standard position. Find an equation of the conic in the rotated coordinates, and find the angle of rotation.

16. $x^2 + xy + y^2 = 1/2$

## Hint

A $45^\circ$ rotation decouples the variables because the two diagonal entries of the matrix are equal.

## Solution

The matrix of the quadratic part is
$$A = \begin{bmatrix} 1 & 1/2 \\ 1/2 & 1 \end{bmatrix},$$
with eigenvalues $3/2$ and $1/2$. Both are positive, so the conic is an **ellipse**.

Since $a = c = 1$, $\cot 2\theta = 0$, which gives $2\theta = 90^\circ$ and $\theta = 45^\circ$. With
$$x = \frac{u - v}{\sqrt{2}}, \qquad y = \frac{u + v}{\sqrt{2}},$$
substitution gives $\frac{3}{2}u^2 + \frac{1}{2}v^2 = \frac{1}{2}$, that is
$$3u^2 + v^2 = 1, \qquad \text{or} \qquad \frac{u^2}{1/3} + v^2 = 1.$$
