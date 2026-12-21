---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 3
question_label: "6.5 Exercise 3"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q03.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 404 / book p. 390)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, find the least squares quadratic fit $y = a_0 + a_1x + a_2x^2$ to the data points, and show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

3. $(2, 0)$, $(3, -10)$, $(5, -48)$, $(6, -76)$

## Hint

Each data point gives a row $[1, x, x^2]$ of the design matrix. Solve the normal equations for the three coefficients.

## Solution

The design matrix and data vector are
$$M = \begin{bmatrix} 1 & 2 & 4 \\ 1 & 3 & 9 \\ 1 & 5 & 25 \\ 1 & 6 & 36 \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 0 \\ -10 \\ -48 \\ -76 \end{bmatrix}.$$
The normal equations $M^TM\mathbf{v} = M^T\mathbf{y}$ are
$$\begin{bmatrix} 4 & 16 & 74 \\ 16 & 74 & 376 \\ 74 & 376 & 2018 \end{bmatrix}\begin{bmatrix} a_0 \\ a_1 \\ a_2 \end{bmatrix} = \begin{bmatrix} -134 \\ -726 \\ -4026 \end{bmatrix},$$
whose solution is $(a_0, a_1, a_2) = (2, 5, -3)$. Thus $y = 2 + 5x - 3x^2$. Substituting the four values of $x$ returns $0$, $-10$, $-48$, $-76$ exactly, so the quadratic passes through every data point and the fit is exact (the graph is the parabola through the four points).
