---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 16
question_label: "6.5 Technology Exercise T6"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q16.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Technology

T6. a. Show that making the substitutions
$$X = \ln x \quad \text{and} \quad Y = \ln y$$
in the equation $y = ax^b$ produces the equation
$$Y = bX + \ln a$$
whose graph in the $XY$-plane is a line of slope $b$ and $Y$-intercept $\ln a$.

b. Part (a) suggests that a curve of the form $y = ax^b$ can be fitted to $n$ data points $(x_i, y_i)$ by letting $X_i = \ln x_i$ and $Y_i = \ln y_i$, then fitting a straight line to the transformed data points $(X_i, Y_i)$ by least squares to find $b$ and $\ln a$, and then computing $a$ from $\ln a$. Use this method to fit a power function model to the following data, and graph the curve and data in the same coordinate system.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | 1.75 | 1.91 | 2.03 | 2.13 | 2.22 | 2.30 | 2.37 | 2.43 |

## Hint

The substitutions turn $y = ax^b$ into a straight line in the variables $X = \ln x$ and $Y = \ln y$. Fit that line, then exponentiate its intercept.

## Solution

**a.** For $x > 0$ and $y > 0$, taking logarithms of $y = ax^b$ gives
$$Y = \ln y = \ln(ax^b) = \ln a + b\ln x = \ln a + bX.$$
Thus $Y = bX + \ln a$ is a line in the $XY$-plane with slope $b$ and $Y$-intercept $\ln a$.

**b.** With $X_i = \ln x_i$ and $Y_i = \ln y_i$ the sums are
$$\sum X \approx 12.8017, \quad \sum X^2 \approx 22.3481, \quad \sum Y \approx 6.0520, \quad \sum XY \approx 10.0922.$$
The normal system for $Y = c + bX$, where $c = \ln a$, is
$$\begin{bmatrix} 8 & 12.8017 \\ 12.8017 & 22.3481 \end{bmatrix}\begin{bmatrix} c \\ b \end{bmatrix} = \begin{bmatrix} 6.0520 \\ 10.0922 \end{bmatrix}.$$
Solving,
$$b \approx 0.21880, \qquad c = \ln a \approx 0.40637,$$
so $a = e^{c} \approx 1.5014$ and the power model is
$$y \approx 1.501\,x^{0.2188}.$$
At $x = 2$ this gives $y \approx 1.75$ and at $x = 9$ it gives $y \approx 2.43$, matching the data at both ends.
