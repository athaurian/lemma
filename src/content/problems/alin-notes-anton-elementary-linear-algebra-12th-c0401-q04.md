---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 4
question_label: "6.5 Exercise 4"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q04.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, find the least squares quadratic fit $y = a_0 + a_1x + a_2x^2$ to the data points, and show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

4. $(1, -2)$, $(0, -1)$, $(1, 0)$, $(2, 4)$

## Hint

Form $M$ with rows $[1, x, x^2]$ and solve $M^TM\mathbf{v} = M^T\mathbf{y}$. Note that $x = 1$ occurs twice with different $y$, so the fit cannot be exact.

## Solution

The design matrix and data vector are
$$M = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 1 & 1 \\ 1 & 2 & 4 \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} -2 \\ -1 \\ 0 \\ 4 \end{bmatrix}.$$
The normal equations are
$$\begin{bmatrix} 4 & 4 & 6 \\ 4 & 6 & 10 \\ 6 & 10 & 18 \end{bmatrix}\begin{bmatrix} a_0 \\ a_1 \\ a_2 \end{bmatrix} = \begin{bmatrix} 1 \\ 6 \\ 14 \end{bmatrix},$$
whose solution is $(a_0, a_1, a_2) = (-1, -5/2, 5/2)$. Thus
$$y = -1 - \frac{5}{2}x + \frac{5}{2}x^2.$$
The two points with $x = 1$ have different $y$-values, so the fit cannot pass through all four points. The residuals are $-1$, $0$, $1$, $0$ (sum zero, sum of squares $2$), and the parabola passes through $(0,-1)$ and $(2,4)$ while splitting the difference between $(1,-2)$ and $(1,0)$.
