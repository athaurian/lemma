---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q158"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 158
question_label: "7.4 Exercise 2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q158.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, find the maximum and minimum values of the given quadratic form subject to the constraint $x^2 + y^2 = 1$, and determine the values of $x$ and $y$ at which the maximum and minimum occur.

$$xy$$

## Hint

Write the form as $\mathbf{x}^T A\mathbf{x}$ with $A = \begin{bmatrix} 0 & 1/2 \\ 1/2 & 0 \end{bmatrix}$ and use its eigenvalues.

## Solution

The symmetric matrix of $xy$ is
$$A = \begin{bmatrix} 0 & \frac{1}{2} \\ \frac{1}{2} & 0 \end{bmatrix},$$
which has eigenvalues $\frac{1}{2}$ and $-\frac{1}{2}$. Unit eigenvectors are $\frac{1}{\sqrt{2}}(1, 1)$ for $\frac{1}{2}$ and $\frac{1}{\sqrt{2}}(1, -1)$ for $-\frac{1}{2}$. Hence the maximum is $\frac{1}{2}$ at $(x, y) = \pm\frac{1}{\sqrt{2}}(1, 1)$ and the minimum is $-\frac{1}{2}$ at $(x, y) = \pm\frac{1}{\sqrt{2}}(1, -1)$.

Equivalently, with $x = \cos\theta$ and $y = \sin\theta$, $xy = \frac{1}{2}\sin 2\theta$, whose range is $[-\frac{1}{2}, \frac{1}{2}]$.
