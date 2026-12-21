---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 12
question_label: "6.5 Technology Exercise T2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q12.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Technology

In Exercises T1–T7, find the normal system for the least squares cubic fit $y = a_0 + a_1x + a_2x^2 + a_3x^3$ to the data points. Solve the system and show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

T2. $(0, -10)$, $(1, -1)$, $(2, 0)$, $(3, 5)$, $(4, 26)$

## Hint

Build $M$ with rows $[1, x, x^2, x^3]$ and $M^T M\mathbf{v} = M^T\mathbf{y}$, then solve for the four coefficients.

## Solution

For $x = 0, 1, 2, 3, 4$ the powers are $\sum x = 10$, $\sum x^2 = 30$, $\sum x^3 = 100$, $\sum x^4 = 354$, $\sum x^5 = 1300$, $\sum x^6 = 4890$, and the right side is $\sum y = 20$, $\sum xy = 118$, $\sum x^2y = 460$, $\sum x^3y = 1798$. The normal system is
$$\begin{bmatrix} 5 & 10 & 30 & 100 \\ 10 & 30 & 100 & 354 \\ 30 & 100 & 354 & 1300 \\ 100 & 354 & 1300 & 4890 \end{bmatrix}\begin{bmatrix} a_0 \\ a_1 \\ a_2 \\ a_3 \end{bmatrix} = \begin{bmatrix} 20 \\ 118 \\ 460 \\ 1798 \end{bmatrix}.$$
Solving gives $(a_0, a_1, a_2, a_3) = (-10, 17, -10, 2)$, so
$$y = -10 + 17x - 10x^2 + 2x^3.$$
Substituting $x = 0, 1, 2, 3, 4$ returns $-10$, $-1$, $0$, $5$, $26$, exactly the data, so the cubic passes through all five points and the graph matches the plotted data.
