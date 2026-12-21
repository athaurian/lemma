---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 13
question_label: "6.5 Technology Exercise T3"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q13.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Technology

In Exercises T1–T7, find the normal system for the least squares cubic fit $y = a_0 + a_1x + a_2x^2 + a_3x^3$ to the data points. Solve the system and show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

T3. The owner of a rapidly expanding business finds that for the first five months of the year the sales (in thousands) are \$4.0, \$4.4, \$5.2, \$6.4, and \$8.0. The owner plots these figures on a graph and conjectures that for the rest of the year, the sales curve can be approximated by a quadratic polynomial. Find the least squares quadratic polynomial fit to the sales curve, and use it to project the sales for the twelfth month of the year.

## Hint

Take the month numbers $x = 1, \ldots, 5$ as inputs and fit $y = a_0 + a_1x + a_2x^2$ to the five sales figures, then evaluate at $x = 12$.

## Solution

With $x = 1, 2, 3, 4, 5$ and $y = 4.0, 4.4, 5.2, 6.4, 8.0$, the normal system for the quadratic fit is
$$\begin{bmatrix} 5 & 15 & 55 \\ 15 & 55 & 225 \\ 55 & 225 & 979 \end{bmatrix}\begin{bmatrix} a_0 \\ a_1 \\ a_2 \end{bmatrix} = \begin{bmatrix} 28 \\ 94 \\ \frac{1854}{5} \end{bmatrix}.$$
Solving gives $(a_0, a_1, a_2) = \left(4, -\frac{1}{5}, \frac{1}{5}\right)$, so
$$y = 4 - \frac{1}{5}x + \frac{1}{5}x^2.$$
This quadratic reproduces the five monthly figures exactly, so it is a reasonable model of the plotted sales curve. Projecting to the twelfth month,
$$y(12) = 4 - \frac{12}{5} + \frac{144}{5} = 30.4,$$
so the projected sales for month 12 are about 30.4 thousand dollars, that is, \$30,400.
