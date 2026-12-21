---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 17
question_label: "6.5 Technology Exercise T7"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q17.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 406 / book p. 392)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Technology

T7. a. Show that making the substitution $X = \ln x$ in the equation $y = a + b\ln x$ produces the equation $y = a + bX$ whose graph in the $Xy$-plane is a line of slope $b$ and $y$-intercept $a$.

b. Part (a) suggests that a curve of the form $y = a + b\ln x$ can be fitted to $n$ data points $(x_i, y_i)$ by letting $X_i = \ln x_i$ and then fitting a straight line to the transformed data points $(X_i, y_i)$ by least squares to find $b$ and $a$. Use this method to fit a logarithmic model to the following data, and graph the curve and data in the same coordinate system.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | 4.07 | 5.30 | 6.21 | 6.79 | 7.32 | 7.91 | 8.23 | 8.51 |

## Hint

With $X = \ln x$ the model becomes the straight line $y = a + bX$. Fit it by least squares and substitute back.

## Solution

**a.** Setting $X = \ln x$ in $y = a + b\ln x$ gives $y = a + bX$, a line in the $Xy$-plane with slope $b$ and $y$-intercept $a$.

**b.** For $X_i = \ln x_i$ the sums are
$$\sum X \approx 12.8017, \quad \sum X^2 \approx 22.3481, \quad \sum y = 54.34, \quad \sum Xy \approx 92.5000.$$
The normal system for $y = a + bX$ is
$$\begin{bmatrix} 8 & 12.8017 \\ 12.8017 & 22.3481 \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} 54.34 \\ 92.5000 \end{bmatrix}.$$
Solving,
$$a \approx 2.0289, \qquad b \approx 2.9768,$$
so the logarithmic model is
$$y \approx 2.029 + 2.977\ln x.$$
At $x = 2$ it gives $y \approx 4.09$ and at $x = 9$ it gives $y \approx 8.57$, close to the data $4.07$ and $8.51$.
