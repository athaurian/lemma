---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 2
question_label: "6.5 Exercise 2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q02.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 404 / book p. 390)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, find the least squares straight line fit $y = ax + b$ to the data points, and show that the result is reasonable by graphing the fitted line and plotting the data in the same coordinate system.

2. $(0, 1)$, $(2, 0)$, $(3, 1)$, $(3, 2)$

## Hint

Build the design matrix with columns $x$ and $1$, form the normal equations, and solve for the slope $a$ and intercept $b$.

## Solution

For the points $(0,1)$, $(2,0)$, $(3,1)$, $(3,2)$,
$$M = \begin{bmatrix} 0 & 1 \\ 2 & 1 \\ 3 & 1 \\ 3 & 1 \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 1 \\ 0 \\ 1 \\ 2 \end{bmatrix}.$$
Then
$$M^TM = \begin{bmatrix} 22 & 8 \\ 8 & 4 \end{bmatrix}, \qquad M^T\mathbf{y} = \begin{bmatrix} 9 \\ 4 \end{bmatrix},$$
so
$$\begin{bmatrix} a \\ b \end{bmatrix} = (M^TM)^{-1}M^T\mathbf{y} = \frac{1}{24}\begin{bmatrix} 4 & -8 \\ -8 & 22 \end{bmatrix}\begin{bmatrix} 9 \\ 4 \end{bmatrix} = \begin{bmatrix} 1/6 \\ 2/3 \end{bmatrix}.$$
The least squares line is $y = \frac{1}{6}x + \frac{2}{3}$. Its residuals are $\frac{1}{3}$, $-1$, $-\frac{1}{6}$, $\frac{5}{6}$, which sum to zero, and the line runs through the middle of the four points.
