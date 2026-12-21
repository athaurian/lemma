---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 1
question_label: "6.5 Exercise 1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q01.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 404 / book p. 390)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, find the least squares straight line fit $y = ax + b$ to the data points, and show that the result is reasonable by graphing the fitted line and plotting the data in the same coordinate system.

1. $(0, 0)$, $(1, 2)$, $(2, 7)$

## Hint

With the model $y = ax + b$, the design matrix has columns $x$ and $1$, and the coefficients solve the normal equations $M^TM\mathbf{v} = M^T\mathbf{y}$.

## Solution

For the points $(0,0)$, $(1,2)$, $(2,7)$,
$$M = \begin{bmatrix} 0 & 1 \\ 1 & 1 \\ 2 & 1 \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 0 \\ 2 \\ 7 \end{bmatrix}.$$
Then
$$M^TM = \begin{bmatrix} 5 & 3 \\ 3 & 3 \end{bmatrix}, \qquad M^T\mathbf{y} = \begin{bmatrix} 16 \\ 9 \end{bmatrix},$$
so
$$\begin{bmatrix} a \\ b \end{bmatrix} = (M^TM)^{-1}M^T\mathbf{y} = \frac{1}{6}\begin{bmatrix} 3 & -3 \\ -3 & 5 \end{bmatrix}\begin{bmatrix} 16 \\ 9 \end{bmatrix} = \begin{bmatrix} 7/2 \\ -1/2 \end{bmatrix}.$$
The least squares line is $y = \frac{7}{2}x - \frac{1}{2}$. The residuals $\frac{1}{2}$, $-1$, $\frac{1}{2}$ sum to zero and the line passes between the three points, so the fit is reasonable.
