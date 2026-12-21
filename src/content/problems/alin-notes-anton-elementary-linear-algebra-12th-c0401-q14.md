---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 14
question_label: "6.5 Technology Exercise T4"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q14.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Technology

In Exercises T1–T7, find the normal system for the least squares cubic fit $y = a_0 + a_1x + a_2x^2 + a_3x^3$ to the data points. Solve the system and show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

T4. Pathfinder is an experimental, lightweight, remotely piloted, solar-powered aircraft that was used in a series of experiments by NASA to determine the feasibility of applying solar power for long-duration, high-altitude flights. In August 1997 Pathfinder recorded the data in the accompanying table relating altitude $H$ and temperature $T$. Show that a linear model is reasonable by plotting the data, and then find the least squares line $H = H_0 + kT$ of best fit.

| Altitude $H$ (thousands of feet) | 15 | 20 | 25 | 30 | 35 | 40 | 45 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Temperature $T$ ($^\circ$C) | 4.5 | −5.9 | −16.1 | −27.6 | −39.8 | −50.2 | −62.9 |

## Hint

Here $T$ is the independent variable and $H$ the dependent one, so the design matrix has columns $T$ and $1$. Successive altitude increases of 5 thousand feet pair with roughly equal temperature drops, which is what makes a linear model plausible.

## Solution

The altitude increases by equal steps while the temperature falls at a nearly constant rate, so the points lie close to a straight line and a linear model is reasonable.

For $H = H_0 + kT$ with $T$ as the independent variable, the normal system is
$$\begin{bmatrix} 7 & \sum T \\ \sum T & \sum T^2 \end{bmatrix}\begin{bmatrix} H_0 \\ k \end{bmatrix} = \begin{bmatrix} \sum H \\ \sum TH \end{bmatrix},$$
with $\sum T = -198$, $\sum T^2 = 9136.52$, $\sum H = 210$, and $\sum TH = -7512.5$. Thus
$$\begin{bmatrix} 7 & -198 \\ -198 & 9136.52 \end{bmatrix}\begin{bmatrix} H_0 \\ k \end{bmatrix} = \begin{bmatrix} 210 \\ -7512.5 \end{bmatrix}.$$
Solving gives
$$H_0 \approx 17.42, \qquad k \approx -0.4447,$$
so the least squares line is
$$H \approx 17.42 - 0.4447\,T.$$
For the recorded temperatures it predicts altitudes from about $15.4$ to $45.4$ thousand feet, matching the table's $15$ to $45$ range.
