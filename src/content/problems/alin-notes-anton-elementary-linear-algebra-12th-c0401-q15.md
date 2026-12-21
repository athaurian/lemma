---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 15
question_label: "6.5 Technology Exercise T5"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q15.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Technology

T5. a. Show that making the substitution $Y = \ln y$ in the equation $y = ae^{bx}$ produces the equation $Y = bx + \ln a$ whose graph in the $xY$-plane is a line of slope $b$ and $Y$-intercept $\ln a$.

b. Part (a) suggests that a curve of the form $y = ae^{bx}$ can be fitted to $n$ data points $(x_i, y_i)$ by letting $Y_i = \ln y_i$, then fitting a straight line to the transformed data points $(x_i, Y_i)$ by least squares to find $b$ and $\ln a$, and then computing $a$ from $\ln a$. Use this method to fit an exponential model to the following data, and graph the curve and data in the same coordinate system.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | 3.9 | 5.3 | 7.2 | 9.6 | 12 | 17 | 23 | 31 |

## Hint

Take logarithms of both sides of $y = ae^{bx}$ to linearize the model, fit the line to the points $(x_i, \ln y_i)$, and exponentiate the intercept to recover $a$.

## Solution

**a.** If $y = ae^{bx}$ and $y > 0$, then
$$Y = \ln y = \ln(ae^{bx}) = \ln a + bx.$$
This is a linear equation $Y = bx + \ln a$ in the $xY$-plane, with slope $b$ and $Y$-intercept $\ln a$.

**b.** The transformed data $(x, \ln y)$ are
$$(0, 1.3610), (1, 1.6677), (2, 1.9741), (3, 2.2618), (4, 2.4849), (5, 2.8332), (6, 3.1355), (7, 3.4340).$$
For the line $Y = c + bx$ the normal system is
$$\begin{bmatrix} 8 & 28 \\ 28 & 140 \end{bmatrix}\begin{bmatrix} c \\ b \end{bmatrix} = \begin{bmatrix} 19.1522 \\ 79.3579 \end{bmatrix},$$
where $c = \ln a$. Solving,
$$b \approx 0.29346, \qquad c = \ln a \approx 1.36691,$$
so $a = e^{c} \approx 3.9232$ and the exponential model is
$$y \approx 3.923\,e^{0.2935x}.$$
It predicts $y \approx 3.92$ at $x = 0$ and $y \approx 30.6$ at $x = 7$, both close to the recorded $3.9$ and $31$, so the fitted curve follows the data closely.
