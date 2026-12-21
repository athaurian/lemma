---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 179
question_label: "7.4 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "false"
  - "true"
  - "true"
  - "false"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(e) determine whether the statement is true or false, and justify your answer.

a. A quadratic form must have either a maximum or minimum value.

b. The maximum value of a quadratic form $\mathbf{x}^T A\mathbf{x}$ subject to the constraint $\|\mathbf{x}\| = 1$ occurs at a unit eigenvector corresponding to the largest eigenvalue of $A$.

c. The Hessian matrix of a function $f$ with continuous second-order partial derivatives is a symmetric matrix.

d. If $(x_0, y_0)$ is a critical point of a function $f$ and the Hessian of $f$ at $(x_0, y_0)$ is $0$, then $f$ has neither a relative maximum nor a relative minimum at $(x_0, y_0)$.

e. If $A$ is a symmetric matrix and $\det(A) < 0$, then the minimum of $\mathbf{x}^T A\mathbf{x}$ subject to the constraint $\|\mathbf{x}\| = 1$ is negative.

## Hint

For a false statement, give a counterexample. For a true statement, argue from the definitions or from the spectral theorem.

## Solution

**a. False.** The quadratic form $q(x, y) = xy$ is unbounded above and below on $\mathbb{R}^2$, since $q(t, t) = t^2$ and $q(t, -t) = -t^2$. It has neither a maximum nor a minimum.

**b. True.** For symmetric $A$ the maximum of $\mathbf{x}^T A\mathbf{x}$ on the unit sphere is the largest eigenvalue, and it is attained exactly at the unit eigenvectors for that eigenvalue.

**c. True.** When the second-order partial derivatives are continuous, the mixed partials are equal, $f_{xy} = f_{yx}$, so the Hessian is symmetric.

**d. False.** For $f(x, y) = x^4 + y^4$ the origin is a critical point and the Hessian there is the zero matrix, yet $f$ has a relative minimum at the origin.

**e. True.** The eigenvalues of $A$ multiply to $\det(A) < 0$, so at least one eigenvalue is negative. The minimum of $\mathbf{x}^T A\mathbf{x}$ on the unit sphere is the smallest eigenvalue, which is therefore negative.
