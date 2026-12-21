---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q198"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 198
question_label: "5.4 Exercise 10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q198.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 342 / book p. 328)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

10. Solve the nondiagonalizable system
$$\begin{aligned} y_1' &= y_1 + y_2 \\ y_2' &= y_2 \end{aligned}$$
[Hint: Solve the second equation for $y_2$, substitute in the first equation, and then multiply both sides of the resulting equation by $e^{-x}$.]

## Hint

The matrix $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ has the repeated eigenvalue $1$ but only one independent eigenvector, so the solution contains a term $xe^{x}$.

## Solution

The coefficient matrix is
$$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.$$

From $y_2' = y_2$ we get
$$y_2 = c_2 e^{x}.$$
Substituting into the first equation,
$$y_1' - y_1 = c_2 e^{x}.$$
Multiplying both sides by the integrating factor $e^{-x}$,
$$e^{-x}y_1' - e^{-x}y_1 = c_2, \qquad \text{that is,} \qquad \left(e^{-x}y_1\right)' = c_2.$$
Integrating,
$$e^{-x}y_1 = c_1 + c_2 x,$$
so
$$y_1 = (c_1 + c_2 x)e^{x}, \qquad y_2 = c_2 e^{x}.$$

Equivalently, in vector form,
$$\begin{bmatrix} y_1 \\ y_2 \end{bmatrix} = c_1 e^{x}\begin{bmatrix} 1 \\ 0 \end{bmatrix} + c_2 e^{x}\begin{bmatrix} x \\ 1 \end{bmatrix}.$$
