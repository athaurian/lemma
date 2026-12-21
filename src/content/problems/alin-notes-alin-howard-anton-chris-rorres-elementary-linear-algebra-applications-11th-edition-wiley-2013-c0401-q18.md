---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 10
question_label: "TF"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["False","True","True","False"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(d) determine whether the statement is true or false, and justify your answer.

(a) Every set of data points has a unique least squares straight line fit.

(b) If the data points $(x_1, y_1), (x_2, y_2), \dots, (x_n, y_n)$ are not collinear, then (2) is an inconsistent system.

(c) If the data points $(x_1, y_1), (x_2, y_2), \dots, (x_n, y_n)$ do not lie on a vertical line, then the expression
$$|y_1 - (a + bx_1)|^2 + |y_2 - (a + bx_2)|^2 + \cdots + |y_n - (a + bx_n)|^2$$
is minimized by taking $a$ and $b$ to be the coefficients in the least squares line $y = a + bx$ of best fit to the data.

(d) If the data points $(x_1, y_1), (x_2, y_2), \dots, (x_n, y_n)$ do not lie on a vertical line, then the expression
$$|y_1 - (a + bx_1)| + |y_2 - (a + bx_2)| + \cdots + |y_n - (a + bx_n)|$$
is minimized by taking $a$ and $b$ to be the coefficients in the least squares line $y = a + bx$ of best fit to the data.

## Hint

A unique least squares line needs the columns of $M$ to be independent, and least squares minimizes the sum of squared residuals, not absolute residuals.

## Solution

(a) False. Uniqueness requires that the data points do not all lie on a vertical line. If all $x_i$ are equal, $M$ has dependent columns, $M^TM$ is singular, and the least squares line is not unique (indeed a line of the form $y = a + bx$ cannot fit points with equal $x$ uniquely).

(b) True. If the points are not collinear, no line passes through all of them, so $M\mathbf{v} = \mathbf{y}$ has no exact solution, that is, the system is inconsistent.

(c) True. This is precisely the least squares line, which minimizes the sum of squared residuals.

(d) False. The least squares line minimizes the sum of squared residuals, not the sum of absolute residuals. For example, for the points $(0,0), (1,1), (2,0)$ the least squares line differs from the line that minimizes the absolute error.
