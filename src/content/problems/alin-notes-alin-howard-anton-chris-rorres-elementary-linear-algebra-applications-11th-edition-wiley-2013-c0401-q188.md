---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 23
question_label: "TF"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["False","True","True","False","True"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(a) A quadratic form must have either a maximum or minimum value.

(b) The maximum value of a quadratic form $\mathbf{x}^TA\mathbf{x}$ subject to the constraint $\|\mathbf{x}\| = 1$ occurs at a unit eigenvector corresponding to the largest eigenvalue of $A$.

(c) The Hessian matrix of a function $f$ with continuous second-order partial derivatives is a symmetric matrix.

(d) If $(x_0, y_0)$ is a critical point of a function $f$ and the Hessian of $f$ at $(x_0, y_0)$ is $\mathbf{0}$, then $f$ has neither a relative maximum nor a relative minimum at $(x_0, y_0)$.

(e) If $A$ is a symmetric matrix and $\det(A) < 0$, then the minimum of $\mathbf{x}^TA\mathbf{x}$ subject to the constraint $\|\mathbf{x}\| = 1$ is negative.

## Hint

An indefinite quadratic form is unbounded in both directions, a zero Hessian makes the test inconclusive, and a negative determinant forces a negative eigenvalue.

## Solution

(a) False. The quadratic form $xy$ (matrix $\begin{bmatrix} 0 & 1/2 \\ 1/2 & 0 \end{bmatrix}$ with eigenvalues $\pm 1/2$) is unbounded above and below on $R^2$, so it has neither a maximum nor a minimum.

(b) True. This is Theorem 7.4.1.

(c) True. Clairaut's theorem gives $f_{xy} = f_{yx}$ when the second partials are continuous, so the Hessian is symmetric.

(d) False. The test is inconclusive when the Hessian is zero. For example $f(x,y) = x^4 + y^4$ has Hessian $\mathbf{0}$ at $(0,0)$ but a relative minimum there.

(e) True. The product of the eigenvalues is $\det A < 0$, so at least one eigenvalue is negative, and the minimum of $\mathbf{x}^TA\mathbf{x}$ on the unit sphere is the smallest eigenvalue, which is negative.
