---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 168
question_label: "7.4 Exercise 12"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q168.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

12. a. Show that the function $f(x, y) = x^3 - 6xy - y^3$ has critical points at $(0, 0)$ and $(-2, 2)$.

b. Use the Hessian form of the second derivative test to show that $f$ has a relative maximum at $(-2, 2)$ and a saddle point at $(0, 0)$.

## Hint

Set the gradient equal to zero, then evaluate the Hessian $\begin{bmatrix} 6x & -6 \\ -6 & -6y \end{bmatrix}$ at each critical point.

## Solution

**a.** Since $f(x, y) = x^3 - 6xy - y^3$,
$$\nabla f = (3x^2 - 6y,\ -6x - 3y^2).$$
Setting this equal to zero gives $y = \frac{x^2}{2}$ and $y^2 = -2x$. Substituting the first equation into the second gives $\frac{x^4}{4} = -2x$, so $x(x^3 + 8) = 0$ and $x = 0$ or $x = -2$. The critical points are $(0, 0)$ and $(-2, 2)$.

**b.** The Hessian is
$$H(x, y) = \begin{bmatrix} 6x & -6 \\ -6 & -6y \end{bmatrix}.$$
At $(0, 0)$, $H = \begin{bmatrix} 0 & -6 \\ -6 & 0 \end{bmatrix}$ has eigenvalues $6$ and $-6$, so $H$ is indefinite and $(0, 0)$ is a saddle point. At $(-2, 2)$, $H = \begin{bmatrix} -12 & -6 \\ -6 & -12 \end{bmatrix}$ has eigenvalues $-6$ and $-18$, so $H$ is negative definite and $(-2, 2)$ is a relative maximum.
