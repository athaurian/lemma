---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 6
question_label: "6.5 Exercise 6"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q06.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

6. Find a curve of the form $y = a + b\sqrt{x}$ that best fits the data points $(3, 1.5)$, $(7, 2.5)$, $(10, 3)$ by making the substitution $X = \sqrt{x}$. Show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

## Hint

With $X = \sqrt{x}$ the model is the line $y = a + bX$. Fit it by least squares to the transformed data and then substitute back.

## Solution

With $X = \sqrt{x}$ the data become $\left(\sqrt{3}, \frac{3}{2}\right)$, $\left(\sqrt{7}, \frac{5}{2}\right)$, $\left(\sqrt{10}, 3\right)$ and the model is $y = a + bX$. The normal equations are
$$\begin{bmatrix} 3 & S \\ S & 20 \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} 7 \\ W \end{bmatrix},$$
where $S = \sqrt{3} + \sqrt{7} + \sqrt{10}$ and $W = \frac{3\sqrt{3}}{2} + \frac{5\sqrt{7}}{2} + 3\sqrt{10}$. Since $\det(M^TM) = 60 - S^2$,
$$a = \frac{140 - SW}{60 - S^2} \approx -0.316, \qquad b = \frac{3W - 7S}{60 - S^2} \approx 1.054.$$
Thus
$$y \approx -0.316 + 1.054\sqrt{x}.$$
At $x = 3, 7, 10$ this gives $y \approx 1.51$, $2.47$, $3.02$, matching the data points closely, so the fitted curve is a reasonable model.
