---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 11
question_label: "6.5 Technology Exercise T1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q11.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Technology

In Exercises T1–T7, find the normal system for the least squares cubic fit $y = a_0 + a_1x + a_2x^2 + a_3x^3$ to the data points. Solve the system and show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

T1. $(-1, -14)$, $(0, -5)$, $(1, -4)$, $(2, 1)$, $(3, 22)$

## Hint

Each data point contributes a row $[1, x, x^2, x^3]$ to the design matrix $M$. The normal system is $M^TM\mathbf{v} = M^T\mathbf{y}$.

## Solution

For $x = -1, 0, 1, 2, 3$ the powers are $\sum x = 5$, $\sum x^2 = 15$, $\sum x^3 = 35$, $\sum x^4 = 99$, $\sum x^5 = 275$, $\sum x^6 = 795$, and the right side is $\sum y = 0$, $\sum xy = 78$, $\sum x^2y = 184$, $\sum x^3y = 612$. The normal system is
$$\begin{bmatrix} 5 & 5 & 15 & 35 \\ 5 & 15 & 35 & 99 \\ 15 & 35 & 99 & 275 \\ 35 & 99 & 275 & 795 \end{bmatrix}\begin{bmatrix} a_0 \\ a_1 \\ a_2 \\ a_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 78 \\ 184 \\ 612 \end{bmatrix}.$$
Solving gives $(a_0, a_1, a_2, a_3) = (-5, 3, -4, 2)$, so
$$y = -5 + 3x - 4x^2 + 2x^3.$$
Substituting the five values of $x$ returns $-14$, $-5$, $-4$, $1$, $22$, exactly the data, so the fitted cubic passes through every point and the graph is the cubic curve through the five plotted points.
