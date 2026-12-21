---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 41
question_label: "Chapter 5 Supplementary Exercise 18"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q41.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Solve the system

$$y_1' = y_1 + 3y_2, \quad y_2' = 2y_1 + 4y_2.$$

b. Find the solution satisfying the initial conditions $y_1(0) = 5$ and $y_2(0) = 6$.

## Hint

Write the system as $y' = Ay$ and use the eigenvalues and eigenvectors of $A$.

## Solution

a. The coefficient matrix is $A = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}$, with characteristic polynomial $\lambda^2 - 5\lambda - 2$ and eigenvalues

$$\lambda_1 = \frac{5-\sqrt{33}}{2}, \quad \lambda_2 = \frac{5+\sqrt{33}}{2}.$$

Corresponding eigenvectors are $v_1 = \left(-\frac{3+\sqrt{33}}{4}, 1\right)$ and $v_2 = \left(\frac{\sqrt{33}-3}{4}, 1\right)$, so the general solution is

$$\begin{bmatrix} y_1 \\ y_2 \end{bmatrix} = c_1e^{\lambda_1 t}v_1 + c_2e^{\lambda_2 t}v_2.$$

b. The initial conditions give $c_1 + c_2 = 6$ for the second coordinate and $-\frac{3+\sqrt{33}}{4}c_1 + \frac{\sqrt{33}-3}{4}c_2 = 5$ for the first. Solving,

$$c_1 = \frac{99-19\sqrt{33}}{33}, \quad c_2 = \frac{99+19\sqrt{33}}{33}.$$

Hence

$$y_1(t) = \frac{55-7\sqrt{33}}{22}e^{\lambda_1 t} + \frac{55+7\sqrt{33}}{22}e^{\lambda_2 t},$$

$$y_2(t) = \frac{99-19\sqrt{33}}{33}e^{\lambda_1 t} + \frac{99+19\sqrt{33}}{33}e^{\lambda_2 t}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q41.py` checks the ODEs and the initial conditions symbolically.
