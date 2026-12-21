---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 10
question_label: "6.5 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "false"
  - "true"
  - "true"
  - "false"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(d) determine whether the statement is true or false, and justify your answer.

a. Every set of data points has a unique least squares straight line fit.

b. If the data points $(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)$ are not collinear, then (2) is an inconsistent system.

c. If the data points $(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)$ do not lie on a vertical line, then the expression
$$|y_1 - (a + bx_1)|^2 + |y_2 - (a + bx_2)^2| + \cdots + |y_n - (a + bx_n)|^2$$
is minimized by taking $a$ and $b$ to be the coefficients in the least squares line $y = a + bx$ of best fit to the data.

d. If the data points $(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)$ do not lie on a vertical line, then the expression
$$|y_1 - (a + bx_1)| + |y_2 - (a + bx_2)| + \cdots + |y_n - (a + bx_n)|$$
is minimized by taking $a$ and $b$ to be the coefficients in the least squares line $y = a + bx$ of best fit to the data.

## Hint

Recall Theorem 6.5.1: the least squares line is unique only when the data points are not all on a vertical line. Compare the two error expressions in (c) and (d) with the quantity the least squares method actually minimizes.

## Solution

**a. False.** Uniqueness requires the $x$-coordinates not to be all equal (Theorem 6.5.1). Data lying on a vertical line, or a single data point, admit infinitely many least squares lines $y = a + bx$.

**b. True.** If the points are not collinear, no line $y = a + bx$ passes through all of them, so $M\mathbf{v} = \mathbf{y}$, which is (2), has no solution and is inconsistent.

**c. True.** The displayed expression is the sum of squared residuals $\|\mathbf{y} - M\mathbf{v}\|^2$ (the second term is printed with the square inside the absolute value, a typesetting slip). The least squares coefficients minimize exactly this quantity.

**d. False.** This expression is the sum of absolute residuals, whose minimizer is generally not the least squares line. For the points $(0,0)$, $(1,1)$, $(2,0)$, the least squares line is $y = \frac{1}{3}$, whereas the absolute-error expression is minimized by $y = 0$ (error $1$ versus $\frac{4}{3}$).
